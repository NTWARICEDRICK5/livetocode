import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
export default function LearningLayout({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <div className="min-h-screen bg-background"><Navbar /><main className="landing-shell pt-28 pb-20"><header className="mb-8"><p className="text-xs tracking-widest text-primary font-semibold mb-3">YOUR NEXT STEP</p><h1 className="text-3xl md:text-4xl font-bold mb-3">{title}</h1><p className="text-muted-foreground max-w-2xl">{description}</p></header><nav aria-label="Learning tools" className="flex flex-wrap gap-3 mb-8 text-sm">{[['Daily challenge','/challenges'],['Guided projects','/projects'],['Study planner','/study'],['My portfolio','/portfolio']].map(([name,url]) => <Link className="px-4 py-2 rounded-lg border border-border hover:border-primary text-primary" key={url} to={url}>{name}</Link>)}</nav>{children}</main><Footer /></div>;
}
