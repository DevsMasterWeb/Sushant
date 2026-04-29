import React from 'react';
import { motion } from 'motion/react';
import { skillsGroups } from '../../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
      <div className="section-container space-y-16">
        <div className="text-center space-y-4">
          <h2 className="heading-lg tracking-tight">Technical & Professional Toolset</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            A comprehensive overview of my capabilities as an IT professional and business analyst.
          </p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {skillsGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -5, borderColor: "rgba(34,211,238,0.2)" }}
              className="glass-card p-6 md:p-8 bg-white/[0.02] border-white/5 h-full transition-all active:scale-[0.98]"
            >
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6 md:mb-8 flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                    className="tech-badge cursor-default px-2 py-1 md:px-3 md:py-1.5"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
