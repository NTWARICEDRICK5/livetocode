import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { catalog } from "@/data/catalog";
import { courseAssessments } from "@/data/courseAssessments";
import Quiz from "@/components/Quiz";

afterEach(cleanup);

describe("Course assessment coverage", () => {
  it.each(catalog.map(c => [c.id]))("%s has three labs and eight valid questions", id => {
    const assessment = courseAssessments[id];
    expect(assessment).toBeDefined();
    expect(assessment.labs).toHaveLength(3);
    expect(assessment.labs.map(l => l.level)).toEqual(["Starter", "Core", "Challenge"]);
    for (const lab of assessment.labs) {
      expect(lab.tasks.length).toBeGreaterThanOrEqual(4);
      expect(lab.successCriteria.length).toBeGreaterThanOrEqual(2);
      expect(lab.scenario.length).toBeGreaterThan(20);
    }
    expect(assessment.quiz).toHaveLength(8);
    expect(new Set(assessment.quiz.map(q => q.q)).size).toBe(8);
    for (const q of assessment.quiz) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(4);
      expect(q.explain).toBeTruthy();
    }
  });
});

describe("Course quiz interaction", () => {
  it("requires all answers, shows a score, and resets for retry", () => {
    const questions = courseAssessments.python.quiz;
    const onPass = vi.fn();
    render(<Quiz questions={questions} onPass={onPass} />);
    expect(screen.getByRole("button", { name: "Submit Quiz" })).toBeDisabled();
    questions.forEach(q => fireEvent.click(screen.getByRole("button", { name: `${String.fromCharCode(65 + q.answer)}. ${q.options[q.answer]}` })));
    fireEvent.click(screen.getByRole("button", { name: "Submit Quiz" }));
    expect(screen.getByText("Score: 8/8 (100%) — Passed!")).toBeInTheDocument();
    expect(onPass).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(screen.getByRole("button", { name: "Submit Quiz" })).toBeDisabled();
  });
});