import React from 'react';
import { motion } from 'motion/react';
import { projects } from '../../data/portfolioData';
import { ArrowUpRight, Search, Briefcase, FileText } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Projects() {
  const navigate = useNavigate();

  return (
    <section id="projects" className="bg-neutral-950 py-24">
      <div className="section-container space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <h2 className="heading-lg tracking-tight">Success Stories</h2>
            <p className="text-neutral-500 max-w-md">
              A curated selection of projects spanning business analysis, system design, and technical research.
            </p>
          </div>
          <div className="flex gap-4">
            <span className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-semibold text-brand-cyan">
              {projects.length} Projects Total
            </span>
          </div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -5 }}
              onClick={() => navigate(`/project/${project.id}`)}
              className="group glass-card flex flex-col h-full bg-white/[0.03] border-white/5 overflow-hidden transition-all duration-300 hover:border-cyan-400/20 active:scale-[0.99] cursor-pointer"
            >
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest px-3 py-1 bg-black border border-white/10 rounded-lg">
                    {project.category}
                  </span>
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/project/${project.id}`);
                    }}
                    className="text-slate-500 hover:text-cyan-400 transition-colors"
                  >
                    <ArrowUpRight size={22} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors tracking-tight">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-[13px] leading-relaxed mb-6 flex-grow font-light">
                  {project.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                    <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">My Role</p>
                    <p className="text-xs text-white font-medium">{project.role}</p>
                  </div>
                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                    <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">Stack</p>
                    <p className="text-xs text-white font-medium truncate">{project.skills.slice(0, 3).join(', ')}</p>
                  </div>
                </div>

                <div className="flex gap-3 mt-auto">
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/project/${project.id}`);
                    }}
                    className="flex-1 bg-white text-black hover:bg-slate-200 text-center py-4 rounded-xl text-[11px] font-bold transition-all shadow-lg uppercase tracking-wider"
                  >
                    View Case Study
                  </div>
                  {project.link ? (
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-6 border border-cyan-400/30 bg-cyan-400/5 text-cyan-400 hover:bg-cyan-400 hover:text-black rounded-xl text-[11px] font-bold transition-all flex items-center justify-center uppercase tracking-wider"
                    >
                      {project.id === 'nepse-analysis' ? 'Read' : 'Visit'}
                    </a>
                  ) : (
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/project/${project.id}`);
                      }}
                      className="px-6 border border-white/10 hover:border-cyan-500/30 text-slate-400 hover:text-cyan-400 rounded-xl text-xs font-bold transition-all flex items-center justify-center"
                    >
                      Details
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

