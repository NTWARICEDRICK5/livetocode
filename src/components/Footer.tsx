import { Link } from "react-router-dom";
import { Code2, Mail, Github, Instagram, ArrowUpRight } from "lucide-react";
import { SiX } from "react-icons/si";

const columns = [
  { title: "Learn", links: [{ label: "Courses", to: "/courses" }, { label: "Learning Paths", to: "/paths" }, { label: "Templates", to: "/templates" }, { label: "Playground", to: "/playground" }] },
  { title: "Your space", links: [{ label: "Dashboard", to: "/dashboard" }, { label: "Notes", to: "/notes" }, { label: "Saved", to: "/saved" }, { label: "Profile", to: "/profile" }] },
  { title: "Technologies", links: [{ label: "Python", to: "/course/python" }, { label: "JavaScript", to: "/course/javascript" }, { label: "React", to: "/course/react" }, { label: "Docker", to: "/course/docker" }, { label: "SQL", to: "/course/sql" }] },
];
const socials = [
  { label: "Instagram", href: "https://www.instagram.com/ntcedrick/", icon: Instagram },
  { label: "GitHub", href: "https://github.com/NTWARICEDRICK5", icon: Github },
  { label: "X (Twitter)", href: "https://x.com/NTWARICedr9c", icon: SiX },
  { label: "Email", href: "mailto:ntwaricedrick3@gmail.com", icon: Mail },
];
const Footer = () => (
  <footer className="border-t border-border/60 bg-card/30">
    <div className="landing-shell py-14 md:py-16">
      <div className="grid grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" aria-label="CodeLearn home" className="inline-flex items-center gap-2.5 font-bold text-xl tracking-tight"><span className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center"><Code2 className="w-5 h-5 text-primary" /></span>Code<span className="text-primary -ml-2.5">Learn</span></Link>
          <p className="mt-5 mb-6 text-sm text-muted-foreground leading-relaxed max-w-xs">Learn, practice, build and debug. Your platform for developing real-world engineering skills.</p>
          <div className="flex gap-2">{socials.map(({ label, href, icon: Icon }) => <a key={label} href={href} aria-label={label} {...(!href.startsWith("mailto:") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-colors"><Icon className="w-4 h-4" /></a>)}</div>
        </div>
        {columns.map(col => <div key={col.title}><h2 className="text-xs font-semibold tracking-wide mb-5">{col.title}</h2><ul className="space-y-3">{col.links.map(link => <li key={link.label}><Link to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">{link.label}</Link></li>)}</ul></div>)}
      </div>
      <div className="mt-12 rounded-xl border border-border/70 bg-background/40 p-6 flex flex-col md:flex-row justify-between md:items-center gap-5">
        <div className="flex items-start gap-4"><div className="w-11 h-11 shrink-0 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-mono text-sm">NC</div><div><h3 className="text-sm font-semibold">Developed by <span className="text-primary">NTWARI Cedrick</span></h3><p className="text-xs text-muted-foreground leading-relaxed mt-2 max-w-lg">Full-stack developer and coding enthusiast dedicated to making programming education accessible to everyone.</p></div></div>
        <a href="mailto:ntwaricedrick3@gmail.com" className="inline-flex flex-wrap items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"><Mail className="w-4 h-4" />ntwaricedrick3@gmail.com<ArrowUpRight className="w-3.5 h-3.5" /></a>
      </div>
      <div className="border-t border-border/60 mt-8 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-[11px] text-muted-foreground"><p>© 2026 CodeLearn. All rights reserved.</p><p>Developed with dedication by NTWARI Cedrick.</p></div>
    </div>
  </footer>
);
export default Footer;
