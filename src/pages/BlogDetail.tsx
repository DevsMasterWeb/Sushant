import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { blogs, personalInfo } from '../data/portfolioData';
import { ArrowLeft, Calendar, Share2, MessageSquare, ArrowRight } from 'lucide-react';

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const blog = blogs.find(b => b.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!blog) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-white mb-4">Article Not Found</h2>
        <Link to="/" className="text-cyan-400 hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Insights
        </Link>
      </div>
    );
  }

  const otherBlogs = blogs.filter(b => b.id !== id).slice(0, 2);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-neutral-950 text-white"
    >
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
            <ArrowLeft size={16} /> Home
          </Link>
          <div className="flex items-center gap-4">
            <button className="text-slate-400 hover:text-cyan-400 transition-colors">
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="pt-32 pb-16 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-4 text-slate-500 text-xs font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {blog.date}</span>
              <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
              <span className="text-cyan-400">Insight</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
              {blog.title}
            </h1>
            <p className="text-lg text-slate-400 font-light leading-relaxed">
              {blog.excerpt}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="aspect-[21/9] rounded-2xl overflow-hidden glass-card border-white/10"
          >
            <img 
              src={blog.coverImage} 
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </header>

      {/* Basic content container */}
      <main className="pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12">
            {/* Author Sidebar */}
            <aside className="md:w-48 shrink-0 space-y-8">
              <div className="space-y-4 pt-2">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Author</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                    <span className="font-bold text-xs">SS</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white leading-none">{personalInfo.name}</p>
                    <p className="text-[10px] text-slate-500 mt-1">Founder @ UdyamFlow</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tags</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-slate-300">BA</span>
                  <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-slate-300">Strategy</span>
                </div>
              </div>
            </aside>

            {/* Article Content */}
            <article className="flex-grow blog-content-wrapper prose prose-invert prose-cyan max-w-none">
              <div dangerouslySetInnerHTML={{ __html: blog.content || '' }} />
            </article>
          </div>
        </div>
      </main>

      {/* More Articles */}
      <section className="py-24 bg-neutral-900/50 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-bold tracking-tight">Continue Reading</h2>
            <Link to="/" className="text-sm text-cyan-400 font-bold hover:underline">View all insights</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherBlogs.map(item => (
              <div 
                key={item.id}
                onClick={() => navigate(`/blog/${item.id}`)}
                className="group glass-card overflow-hidden cursor-pointer hover:border-cyan-400/20 transition-all"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={item.coverImage} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{item.date}</div>
                  <h3 className="text-lg font-bold group-hover:text-cyan-400 transition-colors line-clamp-1">{item.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{item.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 bg-neutral-950 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8">
           <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto text-cyan-400 mb-8">
             <MessageSquare size={32} />
           </div>
           <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Have a question or feedback?</h2>
           <p className="text-slate-400 text-lg font-light leading-relaxed">
             I'm always open to discussing business analysis trends or project management strategies. Let's connect on LinkedIn or send me a message.
           </p>
           <div className="pt-4">
             <button 
              onClick={() => navigate('/#contact')}
              className="px-8 py-4 bg-white text-black rounded-xl font-bold hover:bg-slate-200 transition-all shadow-xl uppercase tracking-widest text-xs"
             >
                Start a Conversation
             </button>
           </div>
        </div>
      </section>
    </motion.div>
  );
}
