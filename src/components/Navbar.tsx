import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Linkedin, FileText, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/#about' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Blog', href: '/#blog' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 px-6 py-3 w-[90%] max-w-5xl rounded-2xl flex items-center justify-between',
        scrolled ? 'bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl skew-x-[-1deg]' : 'bg-white/5 backdrop-blur-md border border-white/10'
      )}
    >
      <div className="flex items-baseline gap-2 shrink-0">
        <Link to="/" className="text-xl font-bold tracking-tight text-white group flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 flex items-center justify-center transition-all shadow-lg group-hover:border-cyan-400/50">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <div className="hidden xs:block overflow-hidden">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex"
            >
              <span className="group-hover:text-cyan-400 transition-colors duration-300">Sushant</span>{' '}
              <span className="text-cyan-400 group-hover:text-white transition-colors duration-300 ml-1">Subedi</span>
            </motion.div>
          </div>
        </Link>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center space-x-6">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
          >
            {link.name}
          </a>
        ))}
        <div className="h-4 w-[1px] bg-white/20"></div>
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-white/5 border border-white/10 rounded-lg text-slate-400 hover:text-white transition-all shadow-sm"
          >
            <Linkedin size={16} />
          </a>
        </div>
      </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="absolute top-24 left-1/2 -translate-x-1/2 w-[90%] bg-[#0A0A0A]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 md:hidden flex flex-col space-y-6 shadow-3xl z-50 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-2xl font-bold text-slate-300 hover:text-cyan-400 flex items-center justify-between group"
                >
                  {link.name}
                  <ChevronRight size={20} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </div>
            <div className="pt-6 border-t border-white/10 flex flex-col space-y-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-lg font-bold text-slate-400 hover:text-white transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                  <Linkedin size={20} />
                </div>
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
