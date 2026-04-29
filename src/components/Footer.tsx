import React from 'react';
import { Linkedin, Mail, MapPin, Globe } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white tracking-tighter hover:text-cyan-400 transition-colors cursor-default">{personalInfo.name}</h3>
            <p className="text-neutral-400 max-w-xs leading-relaxed">
              {personalInfo.tagline}
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest">Connect</h4>
            <div className="flex flex-col space-y-3">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors">
                <Mail size={18} className="text-brand-cyan" />
                {personalInfo.email}
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors">
                <Linkedin size={18} className="text-brand-cyan" />
                LinkedIn Profile
              </a>
              <div className="flex items-center gap-3 text-neutral-400">
                <MapPin size={18} className="text-brand-cyan" />
                {personalInfo.location}
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              <a href="/#about" className="text-neutral-400 hover:text-white text-sm transition-colors">About</a>
              <a href="/#projects" className="text-neutral-400 hover:text-white text-sm transition-colors">Projects</a>
              <a href="/#skills" className="text-neutral-400 hover:text-white text-sm transition-colors">Skills</a>
              <a href="/#contact" className="text-neutral-400 hover:text-white text-sm transition-colors">Contact</a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
             <a href="#" className="text-neutral-500 hover:text-white transition-colors"><Globe size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
