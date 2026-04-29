import React, { useEffect } from 'react';
import Hero from '../components/home/Hero';
import About from '../components/home/About';
import Projects from '../components/home/Projects';
import Skills from '../components/home/Skills';
import Journey from '../components/home/Journey';
import BlogAndContact from '../components/home/BlogAndContact';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="overflow-hidden"
    >
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Journey />
      <BlogAndContact />
    </motion.main>
  );
}
