import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { projects } from '../data/portfolioData';
import { ArrowLeft, CheckCircle2, ChevronRight, Layout, Link as LinkIcon, Cpu, Users, Target } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 px-6">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold text-white">Project Not Found</h1>
          <Link to="/" className="inline-block px-8 py-3 bg-white text-black rounded-xl font-bold">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pt-32 pb-24 bg-neutral-950 min-h-screen"
    >
      <div className="section-container">
        {/* Header */}
        <div className="space-y-8 mb-16">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-neutral-500 hover:text-white transition-colors"
          >
            <ArrowLeft size={18} /> Back
          </button>
          
          <div className="space-y-4">
             <span className="px-3 py-1 bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-bold rounded-full uppercase tracking-widest">
               {project.category}
             </span>
             <h1 className="heading-lg !text-white">{project.title}</h1>
             <p className="text-xl text-neutral-400 max-w-3xl leading-relaxed">
               {project.description}
             </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-24">
           {[
             { label: 'Role', value: project.role, icon: Users },
             { label: 'Problem', value: project.problem, icon: Target },
             { label: 'Key Outcome', value: project.outcome, icon: CheckCircle2 },
             { label: 'Technologies', value: project.skills.join(', '), icon: Cpu },
           ].map((stat, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.04)" }}
               className="glass-card p-4 md:p-6 border-white/5 bg-white/[0.02] flex flex-col h-full transition-all"
             >
               <div className="text-cyan-400 mb-3">
                 <stat.icon size={20} />
               </div>
               <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">{stat.label}</p>
               <p className="text-xs md:text-sm font-bold text-slate-200 line-clamp-2 md:line-clamp-3 leading-relaxed tracking-tight flex-grow">{stat.value}</p>
             </motion.div>
           ))}
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-8 space-y-20">
            
            {project.longDescription && (
              <section className="space-y-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                   <div className="w-1.5 h-6 bg-cyan-400 rounded-full" /> Case Study Overview
                </h2>
                <p className="text-slate-400 leading-relaxed text-lg font-light">
                  {project.longDescription}
                </p>
              </section>
            )}

            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <div className="w-1.5 h-6 bg-brand-violet rounded-full" /> Solution Approach
              </h2>
              <div className="glass-card p-10 bg-white/[0.02] border-white/5 leading-relaxed shadow-3xl">
                 <p className="text-slate-300">
                    To address this, we followed a structured {project.skills.includes('SDLC') ? 'SDLC' : 'Agile'} methodology, beginning with thorough requirement gathering and stakeholder interviews. 
                 </p>
                 {project.features && (
                   <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                     {project.features.map((feature, i) => (
                       <div key={i} className="flex gap-3 text-xs text-slate-400 font-medium">
                          <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                       </div>
                     ))}
                   </div>
                 )}
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <div className="w-1.5 h-6 bg-cyan-400 rounded-full" /> Lessons Learned
              </h2>
              <p className="text-slate-400 leading-relaxed font-light">
                {project.learning}
              </p>
            </section>

          </div>

          <div className="lg:col-span-4 space-y-12">
             <div className="glass-card p-8 bg-white/[0.03] overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-2xl -mr-16 -mt-16" />
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Tools & Tech</h3>
                <div className="flex flex-wrap gap-2">
                   {project.skills.map(s => (
                     <span key={s} className="tech-badge">
                       {s}
                     </span>
                   ))}
                </div>
                
                {project.id === 'scholar-ai' && project.techStack && (
                  <div className="mt-10 space-y-4 pt-8 border-t border-white/5">
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Frontend</p>
                      <p className="text-xs text-slate-400 font-medium">{project.techStack.frontend}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Vector Data</p>
                      <p className="text-xs text-slate-400 font-medium">{project.techStack.vectorDb}</p>
                    </div>
                  </div>
                )}
             </div>

             <div className="p-8 glass-card border-white/5 space-y-6">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Project Outcome</h3>
                <p className="text-sm text-slate-300 leading-relaxed italic font-medium">
                  "{project.outcome}"
                </p>
                {project.link ? (
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-cyan-400 text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-cyan-300 transition-all text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                  >
                    <LinkIcon size={16} /> {project.id === 'nepse-analysis' ? 'Read on Medium' : 'Visit Live Project'}
                  </a>
                ) : (
                  <button 
                    onClick={() => navigate('/#contact')}
                    className="w-full bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all text-xs uppercase tracking-widest"
                  >
                    <Layout size={16} /> Request Demo
                  </button>
                )}
             </div>
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="mt-32 pt-12 border-t border-neutral-900 flex flex-col sm:flex-row justify-between items-center gap-8">
           <div className="text-center sm:text-left">
             <p className="text-xs text-neutral-600 uppercase font-bold tracking-widest mb-2">Next Project</p>
             <h4 className="text-xl font-bold text-white tracking-tight">View other case studies</h4>
           </div>
           <Link to="/#projects" className="px-8 py-4 bg-neutral-800 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-neutral-700 transition-all">
             Browse Portfolio <ChevronRight size={20} />
           </Link>
        </div>
      </div>
    </motion.main>
  );
}
