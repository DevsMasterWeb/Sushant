import React from 'react';
import { motion } from 'motion/react';
import { experience, education } from '../../data/portfolioData';
import { GraduationCap, Briefcase, Calendar } from 'lucide-react';

export default function Journey() {
  return (
    <section id="experience" className="bg-neutral-950 py-24">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Experience Timeline */}
          <div className="space-y-12">
            <div className="space-y-4 text-center lg:text-left">
               <h2 className="heading-lg tracking-tight">Professional Journey</h2>
               <p className="text-slate-500 text-xs font-bold uppercase tracking-widest px-4 border-l-2 border-white/10 inline-block">Building a bridge to excellence.</p>
            </div>
            
            <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 md:before:ml-0 md:before:left-1/2 md:before:-translate-x-px before:h-full before:w-px before:bg-white/5">
               {experience.map((item, index) => (
                 <motion.div 
                   key={index}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: index * 0.1 }}
                   className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                 >
                    {/* Icon Dot */}
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-black text-slate-500 group-hover:text-cyan-400 group-hover:border-cyan-500/30 transition-all shadow-2xl shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                       <Briefcase size={16} />
                    </div>
                    {/* Content Card */}
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 md:p-8 border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all transform hover:scale-[1.02]">
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                          <div className="font-bold text-white tracking-tight uppercase text-xs md:text-sm">{item.title}</div>
                          <time className="font-mono text-[10px] uppercase text-cyan-400/60 font-bold bg-cyan-400/5 px-2 py-1 rounded border border-cyan-400/10 self-start sm:self-auto">{item.period}</time>
                       </div>
                       <div className="text-cyan-400 font-bold text-[11px] md:text-xs mb-3 uppercase tracking-widest">{item.organization}</div>
                       <div className="text-slate-400 text-sm leading-relaxed font-light">{item.description}</div>
                    </div>
                 </motion.div>
               ))}
            </div>
          </div>

          {/* Education & Certificates */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="heading-lg tracking-tight">Educational Base</h2>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest px-4 border-l-2 border-white/10">Academic foundations in IT & Systems.</p>
            </div>

            <div className="space-y-6">
               <div className="glass-card p-8 border-l-4 border-cyan-500 shadow-2xl skew-x-[-1deg]">
                  <div className="flex gap-6 skew-x-[1deg]">
                    <div className="w-14 h-14 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-cyan-400 shrink-0">
                      <GraduationCap size={28} />
                    </div>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <h4 className="text-xl font-bold text-white tracking-tight leading-tight">{education.university}</h4>
                        <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest">{education.college}</p>
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[9px] font-bold uppercase text-slate-500 tracking-tighter">
                        <Calendar size={10} />
                        {education.period}
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed font-medium">
                        {education.description}
                      </p>
                    </div>
                  </div>
               </div>

               <div className="glass-card p-6 flex items-center gap-6 glass-card-hover">
                 <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-slate-500 shrink-0">
                    <GraduationCap size={22} />
                 </div>
                 <div>
                    <h4 className="font-bold text-white leading-tight uppercase text-xs">{education.highSchool.title}</h4>
                    <p className="text-[11px] text-slate-500 font-bold tracking-widest uppercase">{education.highSchool.institution}</p>
                 </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
