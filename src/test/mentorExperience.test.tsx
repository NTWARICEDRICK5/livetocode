import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import TutorChat from "@/components/TutorChat";

function mount() { return render(<MemoryRouter><TooltipProvider><TutorChat /></TooltipProvider></MemoryRouter>); }
beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
describe("AI Mentor friendly, nonintrusive interactions", () => {
  it("opens and closes with keyboard focus returned to the launcher", () => {
    mount();
    const launcher = screen.getByRole("button", { name: "Open AI Mentor" });
    launcher.focus();
    fireEvent.click(launcher);
    expect(screen.getByRole("dialog", { name: "AI Mentor" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close AI Mentor" })).toHaveFocus();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open AI Mentor" })).toHaveFocus();
  });
  it("shows varied greetings occasionally, hides them, and honors dismissal", () => {
    mount();
    expect(screen.queryByText("Hey, I'm CodeLearn AI. What can I help you with?")).not.toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(6000); });
    expect(screen.getByText("Hey, I'm CodeLearn AI. What can I help you with?")).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(10000); });
    expect(screen.queryByText("Hey, I'm CodeLearn AI. What can I help you with?")).not.toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(104000); });
    expect(screen.getByText("Stuck on a coding problem? I'm here to help!")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss mentor greeting" }));
    act(() => { vi.advanceTimersByTime(240000); });
    expect(screen.queryByRole("button", { name: "Dismiss mentor greeting" })).not.toBeInTheDocument();
  });
  it("opens the real panel from a greeting and stays quiet while it is open", () => {
    mount();
    act(() => { vi.advanceTimersByTime(6000); });
    fireEvent.click(screen.getByText("Hey, I'm CodeLearn AI. What can I help you with?"));
    expect(screen.getByLabelText("Message AI Mentor")).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(240000); });
    expect(screen.queryByRole("button", { name: "Dismiss mentor greeting" })).not.toBeInTheDocument();
  });
  it("does not automatically greet learners who prefer reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    mount();
    act(() => { vi.advanceTimersByTime(240000); });
    expect(screen.queryByRole("button", { name: "Dismiss mentor greeting" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open AI Mentor" }));
    expect(screen.getByRole("dialog", { name: "AI Mentor" })).toBeInTheDocument();
  });
});
