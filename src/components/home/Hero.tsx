import React from 'react';
import { motion } from 'motion/react';
import { personalInfo } from '../../data/portfolioData';
import { Linkedin, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-32 pb-20 overflow-hidden bg-[#050505]">
      {/* Background elements with movement */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-[10%] -left-10 w-full max-w-lg h-96 bg-cyan-500/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.08, 0.05]
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-[10%] right-[-10%] w-full max-w-md h-96 bg-brand-violet/5 rounded-full blur-[100px]" 
        />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-12 xl:col-span-10 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 md:space-y-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              className="relative"
            >
              <div className="w-40 h-40 md:w-64 md:h-64 bg-neutral-900 rounded-full border-2 border-white/10 flex items-center justify-center overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.2)] group relative cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <img 
                  src={personalInfo.avatar} 
                  alt={personalInfo.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2 w-8 h-8 md:w-10 md:h-10 bg-cyan-400 rounded-full flex items-center justify-center border-4 border-[#050505] shadow-lg"
              >
                <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-[#050505] rounded-full" />
              </motion.div>
            </motion.div>

            <div className="space-y-4 md:space-y-6">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white hover:text-cyan-400 transition-all duration-500 cursor-default select-none transform hover:scale-[1.02] active:scale-[0.98] hover:drop-shadow-[0_0_20px_rgba(34,211,238,0.3)] tracking-tight"
              >
                {personalInfo.name}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-brand-cyan bg-clip-text text-transparent tracking-tight"
              >
                {personalInfo.title}
              </motion.p>
              {personalInfo.secondaryTitle && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full w-fit mx-auto lg:mx-0 group hover:border-cyan-400/30 transition-colors"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  <span className="text-sm md:text-base font-medium text-slate-300 group-hover:text-cyan-400 transition-colors">{personalInfo.secondaryTitle}</span>
                </motion.div>
              )}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-base md:text-lg lg:text-xl max-w-2xl text-slate-400 leading-relaxed font-light px-4 lg:px-0"
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap justify-center lg:justify-start gap-2 md:gap-3 mb-4 lg:mb-8"
            >
              {personalInfo.heroBadges.map((badge, idx) => (
                <motion.span
                  key={badge}
                  whileHover={{ y: -2, backgroundColor: "rgba(255,255,255,0.15)" }}
                  className="tech-badge cursor-default text-[10px] md:text-xs"
                >
                  {badge}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-6 lg:px-0"
            >
              <a
                href="#projects"
                className="px-8 py-4 bg-white text-black rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2 group shadow-xl active:scale-95"
              >
                View Case Studies
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
