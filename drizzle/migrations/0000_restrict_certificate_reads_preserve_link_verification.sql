DROP POLICY "Anyone can verify a certificate" ON public.certificates;
CREATE POLICY "Users view own certificates" ON public.certificates FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
REVOKE SELECT ON public.certificates FROM anon;
GRANT SELECT ON public.certificates TO authenticated;
CREATE INDEX IF NOT EXISTS certificates_user_id_idx ON public.certificates(user_id);
CREATE OR REPLACE FUNCTION public.verify_certificate(certificate_id uuid)
RETURNS TABLE (id uuid, course_name text, learner_name text, score integer, total integer, issued_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
 SELECT c.id, c.course_name, c.learner_name, c.score, c.total, c.issued_at
 FROM public.certificates c WHERE c.id = certificate_id LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.verify_certificate(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.verify_certificate(uuid) TO anon, authenticated;
COMMENT ON FUNCTION public.verify_certificate(uuid) IS 'Public verification of one exact shared certificate ID; excludes user_id and disallows enumeration.';