import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { courses } from "@/data/courses";

/** A bounded read of the seven interactive curricula; no account writes or invented progress. */
export function useLearningOverview() {
  const { user } = useAuth();
  const query = useQuery({
    queryKey: ["landing-learning-progress", user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase.from("lesson_progress")
        .select("course_id, lesson_id, completed, updated_at")
        .eq("user_id", user!.id)
        .in("course_id", courses.map(course => course.id))
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  return { user, progress: query.data ?? [], loading: query.isLoading, error: query.isError, retry: query.refetch };
}
