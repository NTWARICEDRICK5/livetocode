import { describe, expect, it } from "vitest";
import { pathLessonProgress } from "@/lib/pathProgress";
import { paths } from "@/data/paths";
import { catalog } from "@/data/catalog";

describe("Learning paths use real course and progress data", () => {
  it("provides six distinct paths whose stages link to existing courses", () => {
    expect(paths).toHaveLength(6);
    expect(new Set(paths.map(path => path.id)).size).toBe(6);
    for (const path of paths) {
      expect(path.steps.length).toBeGreaterThan(0);
      for (const step of path.steps) expect(catalog.some(course => course.id === step.courseId)).toBe(true);
    }
  });
  it("counts only completed, distinct, valid lessons from courses in the path", () => {
    const path = { ...paths[0], steps: [{ title: "Python", summary: "", outcomes: [], courseId: "python" }] };
    const courseList = [{ id: "python", lessons: [{ id: "one" }, { id: "two" }] }, { id: "html", lessons: [{ id: "one" }] }];
    const rows = [
      { course_id: "python", lesson_id: "one", completed: true },
      { course_id: "python", lesson_id: "one", completed: true },
      { course_id: "python", lesson_id: "two", completed: false },
      { course_id: "python", lesson_id: "unknown", completed: true },
      { course_id: "html", lesson_id: "one", completed: true },
    ];
    expect(pathLessonProgress(path, courseList, rows)).toEqual({ completed: 1, total: 2, percent: 50 });
    expect(pathLessonProgress(path, courseList, [])).toEqual({ completed: 0, total: 2, percent: 0 });
  });
  it("does not invent lesson totals for curricula without completion tracking", () => {
    expect(pathLessonProgress({ ...paths[0], steps: [{ title: "React", summary: "", outcomes: [], courseId: "react" }] }, [], [])).toEqual({ completed: 0, total: 0, percent: 0 });
  });
});
