import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, FlaskConical, Terminal, Compass } from "lucide-react";
import { catalog } from "@/data/catalog";
import { courses } from "@/data/courses";
import { getCourseAssessment } from "@/data/courseAssessments";

const stats = [
  { value: catalog.length, label: "Courses to explore", detail: "Find your next skill", to: "/courses", icon: BookOpen },
  { value: catalog.reduce((sum, course) => sum + (getCourseAssessment(course.id)?.labs.length ?? 0), 0), label: "Hands-on course labs", detail: "Learn by doing", to: "/course/python", icon: FlaskConical },
  { value: courses.length, label: "Playground languages", detail: "Run your first program", to: "/playground", icon: Terminal },
  { value: null, label: "Your learning journey", detail: "Choose your direction", to: "/paths", icon: Compass },
];

export default function LandingStats() {
  const ref = useRef<HTMLElement>(null);
  const [fraction, setFraction] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setFraction(0);
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const animate = (now: number) => {
        const elapsed = Math.min((now - start) / 1100, 1);
        setFraction(1 - Math.pow(1 - elapsed, 3));
        if (elapsed < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return <section ref={ref} aria-label="Explore CodeLearn" className="border-y border-border/60 bg-card/30">
    <div className="landing-shell grid grid-cols-2 lg:grid-cols-4 gap-3 py-6">
      {stats.map(({ value, label, detail, to, icon: Icon }) => <Link key={label} to={to} className="landing-stat group" aria-label={`${value ?? "Your pace"} ${label}`}>
        <div className="flex items-center justify-between text-primary mb-4"><Icon className="w-5 h-5" /><ArrowUpRight className="w-4 h-4 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
        <p className="font-bold text-3xl md:text-4xl tracking-tight tabular-nums" aria-hidden="true">{value === null ? "Your pace" : Math.round(value * fraction)}<span className="text-primary">.</span></p>
        <p className="text-sm mt-2 font-medium">{label}</p><p className="text-xs text-muted-foreground mt-1">{detail}</p>
      </Link>)}
    </div>
  </section>;
}