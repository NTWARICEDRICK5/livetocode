import TechIcon from "@/components/TechIcon";
import { useEffect, useState } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { courses } from "@/data/courses";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LessonStageTabs from "@/components/LessonStageTabs";
import RecommendedForYou from "@/components/RecommendedForYou";
import CourseOutline from "@/components/CourseOutline";
import CourseLabs from "@/components/CourseLabs";
import Quiz from "@/components/Quiz";
import { getCourseAssessment } from "@/data/courseAssessments";
import { getCatalogCourse } from "@/data/catalog";

import { ChevronLeft, ChevronRight, BookOpen, Clock, ArrowLeft, CheckCircle2, Check, SearchX, Sparkles } from "lucide-react";
import { askMentor, buildLessonContext, lessonSuggestions } from "@/lib/mentor";
import { lessonExtras } from "@/data/lessonExtras";
import { useAuth } from "@/hooks/useAuth";
import { pullProgress } from "@/lib/progressSync";
import { supabase } from "@/integrations/supabase/client";

const CoursePage = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedLesson = searchParams.get("lesson");
  const selectedCourse = courses.find(item => item.id === courseId);
  const requestedIndex = selectedCourse?.lessons.findIndex(item => item.id === requestedLesson) ?? -1;
  const activeLesson = requestedIndex >= 0 ? requestedIndex : 0;
  const setActiveLesson = (index: number) => {
    const lessonId = selectedCourse?.lessons[index]?.id;
    if (lessonId) setSearchParams(previous => { previous.set("lesson", lessonId); return previous; });
  };
  const [assessmentTab, setAssessmentTab] = useState<"labs" | "quiz" | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());
  const { user } = useAuth();

  const course = courses.find((c) => c.id === courseId);
  const assessment = course ? getCourseAssessment(course.id) : undefined;

  // Hydrate completed lessons for this course from DB when signed in
  useEffect(() => {
    if (!user || !course) return;
    (async () => {
      await pullProgress(user.id);
      const { data } = await supabase
        .from("lesson_progress")
        .select("lesson_id, completed")
        .eq("user_id", user.id)
        .eq("course_id", course.id)
        .eq("completed", true);
      if (!data) return;
      const idxs = new Set<number>();
      data.forEach((r) => {
        const idx = course.lessons.findIndex((l) => l.id === r.lesson_id);
        if (idx >= 0) idxs.add(idx);
      });
      setCompletedLessons(idxs);
    })();
  }, [user, course]);

  if (!course) {
    const outline = getCatalogCourse(courseId);
    if (outline) return <CourseOutline course={outline} />;
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Navbar />
        <div className="text-center mt-20">
          <SearchX className="w-14 h-14 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-3xl font-bold mb-4">Course Not Found</h1>
          <Link to="/courses" className="text-primary hover:underline">← Browse all courses</Link>
        </div>
      </div>
    );
  }


  const lesson = course.lessons[activeLesson];

  const extras = lessonExtras[`${course.id}:${lesson.id}`];
  const lessonExerciseList = extras
    ? [
        { title: "Practice", prompt: extras.practice.instructions },
        { title: extras.apply.title, prompt: extras.apply.description },
      ]
    : [];
  const mentorContext = buildLessonContext({
    courseName: course.name,
    lessonTitle: lesson.title,
    objective: lesson.description,
    bullets: [
      ...(extras?.quiz.map((q) => q.q) ?? []),
      ...(lesson.code ? ["The lesson demo code is:\n" + lesson.code] : []),
    ],
    exercises: lessonExerciseList,
  });
  const openMentor = (prompt: string) =>
    askMentor({
      prompt,
      topic: lesson.title,
      context: mentorContext,
      suggestions: lessonSuggestions(lesson.title, lessonExerciseList),
    });
  const mentorChips = [
    { label: "Explain this lesson", prompt: `Explain "${lesson.title}" in ${course.name} using this lesson's objective, with one short example.` },
    { label: "Hint for the practice task", prompt: `Give me a hint (not the solution) for this lesson's practice task.` },
    { label: "Quiz me", prompt: `Ask me 3 questions based on this lesson's objectives, one at a time, and check my answers.` },
  ];

  const markComplete = () => {
    const updated = new Set(completedLessons);
    updated.add(activeLesson);
    setCompletedLessons(updated);
    if (user && course) {
      supabase.from("lesson_progress").upsert(
        { user_id: user.id, course_id: course.id, lesson_id: course.lessons[activeLesson].id, completed: true },
        { onConflict: "user_id,course_id,lesson_id" }
      ).then(() => {});
    }
  };

  const goNext = () => {
    markComplete();
    if (activeLesson < course.lessons.length - 1) {
      setActiveLesson(activeLesson + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goPrev = () => {
    if (activeLesson > 0) {
      setActiveLesson(activeLesson - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const progress = Math.round((completedLessons.size / course.lessons.length) * 100);

  // Map markdown-like content to styled text
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**") && line.includes(":")) {
        const text = line.replace(/\*\*/g, "");
        return <p key={i} className="font-bold text-foreground mb-1">{text}</p>;
      }
      if (line.startsWith("- ")) {
        const parts = line.substring(2);
        return (
          <li key={i} className="ml-4 text-muted-foreground flex items-start gap-2 mb-1">
            <span className="text-primary mt-1 flex-shrink-0">•</span>
            <span dangerouslySetInnerHTML={{
              __html: parts.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
                         .replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 rounded bg-secondary text-primary font-mono text-xs">$1</code>')
            }} />
          </li>
        );
      }
      if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ") || line.startsWith("4. ")) {
        return (
          <li key={i} className="ml-4 text-muted-foreground mb-1">
            <span dangerouslySetInnerHTML={{
              __html: line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
                         .replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 rounded bg-secondary text-primary font-mono text-xs">$1</code>')
            }} />
          </li>
        );
      }
      if (line === "") return <div key={i} className="h-3" />;
      return (
        <p key={i} className="text-muted-foreground leading-relaxed mb-1"
          dangerouslySetInnerHTML={{
            __html: line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
                       .replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 rounded bg-secondary text-primary font-mono text-xs">$1</code>')
          }}
        />
      );
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-16 flex flex-col lg:flex-row min-h-screen">
        {/* Sidebar */}
        <aside className="lg:w-72 xl:w-80 flex-shrink-0 border-r border-border/50 bg-card/30">
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-4">
            {/* Course info */}
            <div className="mb-6">
              <Link to="/" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
                <ArrowLeft className="w-4 h-4" />
                All Courses
              </Link>

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold mb-3"
                style={{ background: course.color }}
              >
                <TechIcon name={course.id} className="w-7 h-7" colored={false} />
              </div>
              <h2 className="font-bold text-lg text-foreground">{course.fullName}</h2>
              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  {course.lessons.length} lessons
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {course.duration}
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-primary rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Lesson list */}
            <nav className="space-y-1">
              {course.lessons.map((l, idx) => (
                <button
                  key={l.id}
                  onClick={() => { setActiveLesson(idx); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className={`w-full text-left px-3 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
                    activeLesson === idx
                      ? "bg-primary/15 text-primary border border-primary/30"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    completedLessons.has(idx)
                      ? "bg-green-500/20 text-green-400"
                      : activeLesson === idx
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary text-muted-foreground"
                  }`}>
                    {completedLessons.has(idx) ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                  </div>
                  <span className="line-clamp-2">{l.title}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <div className="max-w-4xl mx-auto px-6 py-10">
            {assessment && (
              <section className="mb-8" aria-label="Course labs and quiz">
                <div className="flex flex-wrap gap-2 mb-4">
                  <button onClick={() => setAssessmentTab(null)} aria-pressed={assessmentTab === null} className="px-4 py-2 rounded-xl border border-border text-sm font-semibold">Lessons</button>
                  <button onClick={() => setAssessmentTab("labs")} aria-pressed={assessmentTab === "labs"} className="px-4 py-2 rounded-xl border border-primary/30 text-primary text-sm font-semibold">Labs</button>
                  <button onClick={() => setAssessmentTab("quiz")} aria-pressed={assessmentTab === "quiz"} className="px-4 py-2 rounded-xl border border-primary/30 text-primary text-sm font-semibold">Course Quiz</button>
                </div>
                {assessmentTab === "labs" && <CourseLabs courseName={course.name} labs={assessment.labs} />}
                {assessmentTab === "quiz" && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold">{course.name} knowledge check</h2>
                    <p className="text-sm text-muted-foreground">{assessment.quiz.length} questions · score 70% or higher to pass. This practice quiz does not award a certificate.</p>
                    <Quiz key={course.id} questions={assessment.quiz} />
                  </div>
                )}
              </section>
            )}

            <div hidden={assessmentTab !== null}>
            {/* Lesson header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <span className="text-primary font-semibold">{course.name}</span>
                <span>/</span>
                <span>Lesson {activeLesson + 1} of {course.lessons.length}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
                {lesson.title}
              </h1>
              <p className="text-muted-foreground text-lg">{lesson.description}</p>

              {/* Lesson-scoped AI Mentor */}
              <div className="mt-5 flex flex-wrap gap-2">
                {mentorChips.map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => openMentor(chip.prompt)}
                    className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/25 text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 5-stage learning cycle: Explain → Demonstrate → Practice → Test → Apply */}
            <div className="mb-8">
              <LessonStageTabs
                courseId={course.id}
                courseName={course.name}
                lessonId={lesson.id}
                explainContent={renderContent(lesson.content)}
                demoCode={lesson.code}
                demoOutput={lesson.output}
                onAllStagesDone={markComplete}
              />
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-border/50">
              <button
                onClick={goPrev}
                disabled={activeLesson === 0}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-border/80 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <button
                onClick={markComplete}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  completedLessons.has(activeLesson)
                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                    : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {completedLessons.has(activeLesson) ? "Completed!" : "Mark Complete"}
              </button>

              <button
                onClick={goNext}
                disabled={activeLesson === course.lessons.length - 1}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {activeLesson === course.lessons.length - 1 ? "Finished!" : "Next Lesson"}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* All topics */}
            <div className="mt-12 card-glass rounded-2xl p-6">
              <h3 className="font-bold text-foreground mb-4">Topics Covered in {course.name}</h3>
              <div className="flex flex-wrap gap-2">
                {course.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1.5 rounded-lg bg-secondary/60 text-muted-foreground text-sm font-mono border border-border/50"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-border/50">
                <h4 className="font-semibold text-foreground mb-3">Why Learn {course.name}?</h4>
                <div className="grid grid-cols-2 gap-2">
                  {course.whyLearn.map((reason) => (
                    <div key={reason} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {reason}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended for you */}
            <RecommendedForYou currentCourseId={course.id} />
            </div>

          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default CoursePage;
