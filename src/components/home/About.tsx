import React from 'react';
import { motion } from 'motion/react';
import { aboutMe, careerFocus } from '../../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="bg-neutral-950">
      <div className="section-container space-y-24">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="heading-lg tracking-tight">About Me</h2>
            <div className="w-20 h-1 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
          </motion.div>
          <div className="space-y-8">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-slate-300 leading-relaxed font-light"
            >
              {aboutMe.bio}
            </motion.p>
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {aboutMe.cards.map((card) => {
                const Icon = card.icon;
                return (
                  <motion.div 
                    key={card.title}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0 }
                    }}
                    whileHover={{ scale: 1.02 }}
                    className="glass-card p-6 space-y-4 border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all"
                  >
                    <div className="w-10 h-10 bg-cyan-400/10 rounded-lg border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                      <Icon size={20} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-sm tracking-tight">{card.title}</h4>
                      <p className="text-[10px] text-slate-500 leading-tight uppercase font-bold tracking-wider">{card.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Career Focus */}
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h3 className="text-3xl font-bold text-white tracking-tight underline decoration-cyan-500/30 underline-offset-8">What I’m Building My Career Around</h3>
            <p className="text-slate-500 max-w-2xl mx-auto uppercase text-[10px] tracking-widest font-bold">
              Engineering the intersection of strategy and implementation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerFocus.map((focus, index) => {
              const Icon = focus.icon;
              return (
                <motion.div
                  key={focus.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-8 group glass-card-hover"
                >
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all duration-500">
                    <Icon size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-3 tracking-tight group-hover:text-cyan-400 transition-colors uppercase">{focus.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                    {focus.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
