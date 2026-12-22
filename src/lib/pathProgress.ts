import type { LearningPath } from "@/data/paths";

interface CourseLessons { id: string; lessons: { id: string }[] }
export interface LearningProgressRow { course_id: string; lesson_id: string; completed: boolean; updated_at?: string }

/** Only actual, supported lesson IDs contribute; repeated rows never inflate progress. */
export function pathLessonProgress(path: LearningPath, courseList: CourseLessons[], progress: LearningProgressRow[]) {
  const ids = new Set(path.steps.map(step => step.courseId).filter(Boolean));
  const lessons = new Set(courseList.filter(course => ids.has(course.id)).flatMap(course => course.lessons.map(lesson => `${course.id}:${lesson.id}`)));
  const completed = new Set(progress.filter(row => row.completed && lessons.has(`${row.course_id}:${row.lesson_id}`)).map(row => `${row.course_id}:${row.lesson_id}`)).size;
  return { completed, total: lessons.size, percent: lessons.size ? Math.round(completed / lessons.size * 100) : 0 };
}
