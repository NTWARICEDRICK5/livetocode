import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { FolderCode, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import LearningLayout from '@/components/LearningLayout';
import TechIcon from '@/components/TechIcon';
import { guidedProjects } from '@/data/guidedProjects';
import { catalog } from '@/data/catalog';
import { projectFinished } from '@/lib/learningTools';
export default function Projects(){
 const {user}=useAuth();const [params,setParams]=useSearchParams();const search=params.get('q')||'';
 const progress=useQuery({queryKey:['projects',user?.id],enabled:!!user,queryFn:async()=>{const {data,error}=await supabase.from('project_progress').select('project_id,completed_steps,solution').eq('user_id',user!.id).order('project_id').limit(500);if(error)throw error;return data;}});
 const filtered=guidedProjects.filter(p=>`${p.title} ${p.courseId} ${p.skills.join(' ')}`.toLowerCase().includes(search.toLowerCase()));
 return <LearningLayout title="Build something real" description="Guided projects turn your lessons into practical skills. Check off each step, save your solution, and choose what to showcase."><label className="block mb-8 max-w-xl"><span className="text-sm text-muted-foreground">Find a project</span><input value={search} onChange={e=>setParams(prev=>{prev.set('q',e.target.value);return prev;})} className="mt-2 w-full bg-secondary border border-border rounded-xl p-3" placeholder="Search by course, skill or project"/></label>{progress.isError&&<p className="text-destructive mb-4">Could not load saved progress. Your projects are still available.</p>}<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{filtered.map(p=>{const saved=progress.data?.find(r=>r.project_id===p.id);const finished=saved&&projectFinished(saved.completed_steps,p.steps.length,saved.solution);return <Link to={`/projects/${p.id}`} key={p.id} className="card-glass rounded-2xl p-6 hover:border-primary/50 transition-colors"><div className="flex justify-between mb-5"><TechIcon name={p.courseId} className="w-8 h-8"/><span className="text-xs text-primary">{finished?'Completed':`${saved?.completed_steps.length||0}/${p.steps.length} steps`}</span></div><p className="text-xs text-muted-foreground mb-2">{catalog.find(c=>c.id===p.courseId)?.name}</p><h2 className="text-lg font-bold mb-3">{p.title}</h2><p className="text-sm text-muted-foreground mb-4">{p.brief}</p><div className="flex items-center gap-2 text-primary text-sm"><FolderCode size={16}/>{p.language?'Open in Playground':'Use your own environment'}<ArrowRight size={16} className="ml-auto"/></div></Link>;})}</div>{!filtered.length&&<p className="text-muted-foreground">No projects match. Try another course or skill.</p>}</LearningLayout>;
}
