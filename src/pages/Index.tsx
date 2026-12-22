import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Check, Code2, Terminal, Play, Compass, Layers, BrainCircuit, Cloud, ShieldCheck, Sparkles, Trophy, Lightbulb, FolderCode, ChartNoAxesCombined } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TechIcon from "@/components/TechIcon";
import { courses } from "@/data/courses";
import { catalog } from "@/data/catalog";
import { paths } from "@/data/paths";
import { getCourseAssessment } from "@/data/courseAssessments";
import { pathLessonProgress } from "@/lib/pathProgress";
import { useLearningOverview } from "@/hooks/useLearningOverview";

const tracks = [
  { name: "Software Engineering", icon: Code2, to: "/paths/software-engineering", detail: "Think like an engineer. Build from fundamentals to full applications.", tag: "THE COMPLETE JOURNEY" },
  { name: "Web Development", icon: Layers, to: "/paths/web-development", detail: "Bring your ideas to life with HTML, CSS, and modern JavaScript.", tag: "BUILD FOR THE WEB" },
  { name: "Python Programming", icon: Terminal, to: "/paths/python-programming", detail: "Your first line of code. Your next automation. Start with Python.", tag: "A GREAT FIRST STEP" },
  { name: "Artificial Intelligence", icon: BrainCircuit, to: "/paths/ai-engineering", detail: "Explore data, machine learning, and intelligent applications.", tag: "CREATE WHAT’S NEXT" },
  { name: "Cloud & Infrastructure", icon: Cloud, to: "/paths/cloud-devops", detail: "Learn to deploy, automate, and scale the systems you build.", tag: "BEHIND THE SCENES" },
  { name: "Cybersecurity", icon: ShieldCheck, to: "/paths/cybersecurity", detail: "Understand the risks. Write safer code. Defend real systems.", tag: "BUILD WITH CONFIDENCE" },
];
const features = [
  { to: "/courses", icon: FolderCode, title: "Build, don’t just watch", detail: "Turn concepts into real projects with hands-on labs and practical challenges." },
  { to: "/playground", icon: Terminal, title: "Your browser is your workspace", detail: "Write, run, and debug code in the Playground. No complicated setup." },
  { to: null, icon: Sparkles, title: "A mentor when you need one", detail: "Ask questions, unpack an error, or get guidance on your current lesson." },
  { to: "/paths", icon: Compass, title: "A clear direction forward", detail: "Follow structured learning paths, from the basics to engineering skills." },
  { to: "/course/python", icon: Lightbulb, title: "Start from absolutely zero", detail: "Friendly explanations and examples make unfamiliar concepts approachable." },
  { to: "/courses", icon: Trophy, title: "Practice with a purpose", detail: "Test your knowledge with quizzes and apply it in course projects." },
];
const steps = [
  { icon: BookOpen, title: "Learn", detail: "Understand the concept", to: "/course/python" },
  { icon: Terminal, title: "Practice", detail: "Run it. Change it. Try again.", to: "/playground" },
  { icon: FolderCode, title: "Build", detail: "Make something of your own", to: "/templates" },
  { icon: Sparkles, title: "Feedback", detail: "Ask your AI Mentor", to: null },
  { icon: ChartNoAxesCombined, title: "Grow", detail: "Track your learning progress", to: "/dashboard" },
];

const Index = () => {
  const [output, setOutput] = useState<string | null>(null);
  const { user, progress, loading, error, retry } = useLearningOverview();
  const recent = progress.find(row => !row.completed && courses.some(course => course.id === row.course_id && course.lessons.some(lesson => lesson.id === row.lesson_id))) ?? progress.find(row => courses.some(course => course.id === row.course_id && course.lessons.some(lesson => lesson.id === row.lesson_id)));
  const recentCourse = courses.find(course => course.id === recent?.course_id);
  const recentLesson = recentCourse?.lessons.find(lesson => lesson.id === recent?.lesson_id);
  const runExample = () => {
    const developer = "You";
    const skills = ["learn", "practice", "build"];
    setOutput([`Hello, ${developer}!`, skills.join(" → ")].join("\n"));
  };
  const openMentor = () => window.dispatchEvent(new Event("open-ai-mentor"));
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        <section className="landing-hero relative overflow-hidden pt-36 pb-16 lg:pt-44 lg:pb-24">
          <div className="landing-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
          <div className="landing-shell relative grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-medium rounded-full border border-primary/20 bg-primary/5 px-3 py-2 text-primary mb-7"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> YOUR NEXT CHAPTER STARTS HERE</div>
              <h1 className="text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[1.06] tracking-[-0.055em] font-extrabold">MASTER CODING<br /><span className="text-muted-foreground">FROM ZERO</span><br /><span className="text-gradient-primary">TO HERO.</span></h1>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg mt-7">Your journey to becoming a skilled engineer starts here. Learn, experiment, build real applications and develop professional engineering skills.</p>
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Link to={user ? "/dashboard" : "/auth?mode=signup"} className="landing-button-primary">{user ? "Continue Learning" : "Start Learning Free"} <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/playground" className="landing-button-secondary"><Play className="w-4 h-4" /> Explore Playground</Link>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-xs text-muted-foreground"><span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-primary" /> Free to learn</span><span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-primary" /> No experience needed</span><span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-primary" /> Learn at your pace</span></div>
            </div>
            <div className="relative min-w-0">
              <div className="landing-editor rounded-2xl border border-border overflow-hidden bg-card shadow-2xl">
                <div className="flex items-center justify-between px-5 py-4 border-b border-border/70 bg-secondary/20"><div className="flex gap-1.5" aria-hidden="true"><span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40" /><span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/25" /><span className="w-2.5 h-2.5 rounded-full bg-primary/60" /></div><span className="text-[11px] text-muted-foreground font-mono">your-first-program.js</span><Code2 className="w-4 h-4 text-muted-foreground" /></div>
                <div className="flex items-center gap-2 px-5 py-3 border-b border-border/60 text-xs"><TechIcon name="javascript" className="w-4 h-4" /> hello.js <span className="ml-auto text-muted-foreground">JavaScript</span></div>
                <div className="py-7 px-4 sm:px-6 font-mono text-xs sm:text-sm leading-8 overflow-x-auto">
                  <div className="flex gap-5"><span className="text-muted-foreground/50 select-none">1</span><span className="text-muted-foreground">// Every great developer starts here.</span></div>
                  <div className="flex gap-5"><span className="text-muted-foreground/50 select-none">2</span><span><span className="text-primary">const</span> developer = <span className="text-accent">"You"</span>;</span></div>
                  <div className="flex gap-5"><span className="text-muted-foreground/50 select-none">3</span><span><span className="text-primary">const</span> skills = [<span className="text-accent">"learn", "practice", "build"</span>];</span></div>
                  <div className="flex gap-5"><span className="text-muted-foreground/50 select-none">4</span><span>&nbsp;</span></div>
                  <div className="flex gap-5"><span className="text-muted-foreground/50 select-none">5</span><span>console.<span className="text-primary">log</span>(<span className="text-accent">`Hello, ${"{developer}"}!`</span>);</span></div>
                  <div className="flex gap-5"><span className="text-muted-foreground/50 select-none">6</span><span>console.<span className="text-primary">log</span>(skills.<span className="text-primary">join</span>(<span className="text-accent">" → "</span>));</span></div>
                </div>
                <div className="flex items-center justify-between px-5 pb-5"><span className="text-[11px] text-muted-foreground">Small steps. Real progress.</span><button className="flex items-center gap-2 px-3 py-2 rounded-md bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors" onClick={runExample}><Play className="w-3 h-3" /> Run example</button></div>
                <div className="border-t border-border bg-background/50 px-5 py-4 min-h-[106px]" aria-live="polite"><div className="flex items-center gap-2 text-[10px] tracking-widest text-muted-foreground mb-3"><Terminal className="w-3 h-3" /> OUTPUT {output && <span className="ml-auto text-primary tracking-normal">Completed</span>}</div>{output ? <pre className="text-xs text-primary leading-6">{output}</pre> : <p className="text-xs text-muted-foreground">Hit run. Your journey begins with a single line.</p>}</div>
              </div>
              <div className="mt-4 flex justify-end"><span className="inline-flex gap-2 items-center text-xs px-3 py-2 rounded-lg border border-primary/20 bg-primary/5 text-primary"><Check className="w-3.5 h-3.5" /> From “hello world” to your next big idea</span></div>
            </div>
          </div>
          <div className="landing-shell relative mt-16"><p className="text-[10px] tracking-[0.2em] text-muted-foreground mb-5">START WITH THE LANGUAGES THAT BUILD THE WORLD</p><div className="flex flex-wrap gap-3">{courses.map(c => <Link key={c.id} to={`/course/${c.id}`} className="flex items-center gap-2.5 border border-border/70 rounded-lg px-4 py-2.5 bg-card/40 hover:border-primary/50 transition-colors text-sm"><TechIcon name={c.id} className="w-5 h-5" />{c.name}</Link>)}</div></div>
        </section>
        <section className="border-y border-border/60 bg-card/30"><div className="landing-shell grid grid-cols-2 md:grid-cols-4 gap-6 py-8">{[{ value: `${catalog.length}`, label: "Courses to explore" }, { value: `${catalog.reduce((total, course) => total + (getCourseAssessment(course.id)?.labs.length ?? 0), 0)}`, label: "Hands-on course labs" }, { value: `${courses.length}`, label: "Playground languages" }, { value: "Your pace", label: "Your learning journey" }].map(s => <div key={s.label} className="md:border-r last:border-0 border-border"><p className="font-bold text-2xl tracking-tight">{s.value}<span className="text-primary">.</span></p><p className="text-xs text-muted-foreground mt-1.5">{s.label}</p></div>)}</div></section>
        {user && <section className="landing-shell pt-10" aria-label="Your learning overview"><div className="rounded-xl border border-primary/20 bg-primary/5 p-6"><p className="text-xs text-primary mb-2">YOUR LEARNING SPACE</p><h2 className="text-xl font-semibold">Welcome back{user.user_metadata?.full_name ? `, ${user.user_metadata.full_name}` : ""}.</h2>{loading ? <p role="status" className="text-sm text-muted-foreground mt-3">Loading your learning progress…</p> : error ? <div className="mt-3"><p className="text-sm text-muted-foreground">Your progress couldn’t be loaded. Your saved work hasn’t changed.</p><button onClick={() => retry()} className="text-sm text-primary mt-2">Try again</button></div> : recentCourse && recentLesson ? <div className="flex flex-col sm:flex-row justify-between gap-4 mt-4"><p className="text-sm text-muted-foreground">Pick up {recentCourse.name}: {recentLesson.title}.</p><Link className="text-sm text-primary inline-flex items-center gap-2" to={`/course/${recentCourse.id}?lesson=${encodeURIComponent(recentLesson.id)}`}>Continue lesson <ArrowRight className="w-4 h-4" /></Link></div> : <p className="text-sm text-muted-foreground mt-3">No lessons started yet. Choose a path below to begin.</p>}<Link to="/dashboard" className="inline-block mt-4 text-xs text-primary">View your dashboard →</Link></div></section>}
        <section id="learning-paths" className="landing-shell py-20 lg:py-24"><div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9"><div><p className="landing-eyebrow">FIND YOUR DIRECTION</p><h2 className="landing-heading">Big ambitions. <span className="text-muted-foreground">Clear paths.</span></h2><p className="text-muted-foreground mt-4 max-w-lg text-sm leading-relaxed">Whether you’re writing your first line or sharpening your skills, there’s a place for you here.</p></div><Link to="/paths" className="inline-flex items-center gap-2 text-sm text-primary">Explore learning paths <ArrowRight className="w-4 h-4" /></Link></div><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{tracks.map(({name,icon: Icon,to,detail,tag}) => { const path = paths.find(item => to === `/paths/${item.id}`); const count = new Set(path?.steps.map(step => step.courseId).filter(id => catalog.some(course => course.id === id))).size; const tracked = path ? pathLessonProgress(path, courses, progress) : null; return <Link key={name} to={to} className="landing-path group"><div className="flex justify-between items-start"><div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/10"><Icon className="w-5 h-5" /></div><ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" /></div><p className="text-[9px] text-muted-foreground tracking-[0.15em] mt-7 mb-2">{tag}</p><h3 className="text-lg font-semibold tracking-tight">{name}</h3><p className="text-sm text-muted-foreground leading-relaxed mt-3">{detail}</p><div className="flex flex-wrap gap-3 text-[11px] text-muted-foreground mt-5"><span>{path?.level}</span><span>{count} {count === 1 ? "course" : "courses"}</span></div>{user && !loading && !error && tracked && tracked.total > 0 && <div className="mt-4"><div role="progressbar" aria-label={`${name} tracked lesson progress`} aria-valuenow={tracked.percent} aria-valuemin={0} aria-valuemax={100} className="h-1 rounded-full bg-secondary overflow-hidden"><div className="h-full bg-primary" style={{width: `${tracked.percent}%`}} /></div><p className="text-[10px] text-muted-foreground mt-2">{tracked.completed}/{tracked.total} tracked lessons completed</p></div>}</Link>; })}</div></section>
        <section className="border-y border-border/60 bg-card/20"><div className="landing-shell py-20 lg:py-24"><div className="text-center mb-12"><p className="landing-eyebrow">THE CODELEARN DIFFERENCE</p><h2 className="landing-heading">Less passive learning.<br /><span className="text-primary">More “I built that.”</span></h2></div><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">{features.map(({icon: Icon,title,detail,to}) => { const content = <><Icon className="w-5 h-5 text-primary shrink-0 mt-1" /><div><h3 className="text-sm font-semibold mb-2">{title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{detail}</p><span className="inline-flex items-center gap-1.5 mt-3 text-xs text-primary">{to ? "Explore" : "Ask your mentor"}<ArrowRight className="w-3 h-3" /></span></div></>; const cls = "flex items-start gap-4 rounded-xl p-3 -m-3 hover:bg-primary/5 transition-colors text-left"; return to ? <Link key={title} to={to} className={cls}>{content}</Link> : <button key={title} onClick={openMentor} className={cls}>{content}</button>; })}</div></div></section>
        <section className="landing-shell py-20 lg:py-24"><p className="landing-eyebrow">A BETTER WAY TO LEARN</p><h2 className="landing-heading">One concept. <span className="text-muted-foreground">Endless possibilities.</span></h2><div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">{steps.map(({icon: Icon,title,detail,to},i) => { const content = <><div className="flex items-center justify-between mb-7"><Icon className="w-5 h-5 text-primary" /><span className="font-mono text-xs text-muted-foreground">0{i+1}</span></div><h3 className="font-semibold mb-2">{title}</h3><p className="text-xs text-muted-foreground leading-relaxed">{detail}</p></>; return to ? <Link key={title} to={to} className="landing-step">{content}</Link> : <button key={title} onClick={openMentor} className="landing-step text-left">{content}</button>; })}</div></section>
        <section className="landing-shell pb-20"><div className="landing-cta relative overflow-hidden rounded-2xl border border-primary/20 px-6 py-12 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"><div className="relative"><p className="landing-eyebrow">YOUR FUTURE ISN’T GOING TO CODE ITSELF</p><h2 className="landing-heading">Start small. <span className="text-primary">Build something great.</span></h2><p className="mt-4 text-sm text-muted-foreground">Your first lesson is waiting. Let’s see what you can create.</p></div><Link to={user ? "/dashboard" : "/auth?mode=signup"} className="landing-button-primary shrink-0 relative">{user ? "Open My Dashboard" : "Get Started Free"} <ArrowRight className="w-4 h-4" /></Link></div></section>
      </main>
      <Footer />
    </div>
  );
};
export default Index;
