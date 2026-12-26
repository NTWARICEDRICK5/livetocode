CREATE TABLE public.challenge_completions (user_id uuid NOT NULL, challenge_day date NOT NULL, challenge_id text NOT NULL, code text NOT NULL, output text NOT NULL, completed_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(user_id,challenge_day));
CREATE TABLE public.project_progress (user_id uuid NOT NULL, project_id text NOT NULL, completed_steps integer[] NOT NULL DEFAULT '{}', solution text NOT NULL DEFAULT '', is_shared boolean NOT NULL DEFAULT false, updated_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(user_id,project_id));
CREATE TABLE public.study_plans (user_id uuid PRIMARY KEY, course_id text NOT NULL DEFAULT 'python', study_days integer[] NOT NULL DEFAULT '{1,3,5}', updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.portfolios (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL UNIQUE, display_name text NOT NULL DEFAULT 'CodeLearn learner', bio text NOT NULL DEFAULT '', is_public boolean NOT NULL DEFAULT false, show_certificates boolean NOT NULL DEFAULT false);
GRANT SELECT,INSERT,UPDATE,DELETE ON public.challenge_completions,public.project_progress,public.study_plans,public.portfolios TO authenticated;
GRANT ALL ON public.challenge_completions,public.project_progress,public.study_plans,public.portfolios TO service_role;
ALTER TABLE public.challenge_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolios ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Learners manage own challenges" ON public.challenge_completions FOR ALL TO authenticated USING(user_id=(select auth.uid())) WITH CHECK(user_id=(select auth.uid()));
CREATE POLICY "Learners manage own projects" ON public.project_progress FOR ALL TO authenticated USING(user_id=(select auth.uid())) WITH CHECK(user_id=(select auth.uid()));
CREATE POLICY "Learners manage own study plan" ON public.study_plans FOR ALL TO authenticated USING(user_id=(select auth.uid())) WITH CHECK(user_id=(select auth.uid()));
CREATE POLICY "Learners manage own portfolio" ON public.portfolios FOR ALL TO authenticated USING(user_id=(select auth.uid())) WITH CHECK(user_id=(select auth.uid()));
CREATE FUNCTION public.read_public_portfolio(portfolio_id uuid) RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT jsonb_build_object('id',p.id,'display_name',p.display_name,'bio',p.bio,'projects',coalesce((SELECT jsonb_agg(jsonb_build_object('project_id',pr.project_id,'solution',pr.solution) ORDER BY pr.project_id) FROM public.project_progress pr WHERE pr.user_id=p.user_id AND pr.is_shared), '[]'::jsonb),'certificates',CASE WHEN p.show_certificates THEN coalesce((SELECT jsonb_agg(jsonb_build_object('id',c.id,'course_name',c.course_name,'issued_at',c.issued_at) ORDER BY c.issued_at DESC) FROM public.certificates c WHERE c.user_id=p.user_id),'[]'::jsonb) ELSE '[]'::jsonb END)
 FROM public.portfolios p WHERE p.id=portfolio_id AND p.is_public;
$$;
REVOKE EXECUTE ON FUNCTION public.read_public_portfolio(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.read_public_portfolio(uuid) TO anon,authenticated,service_role;