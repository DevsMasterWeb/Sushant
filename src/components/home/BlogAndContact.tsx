import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { blogs, personalInfo } from '../../data/portfolioData';
import { ArrowRight, Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BlogAndContact() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        setStatus('success');
        form.reset();
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="bg-neutral-950">
      {/* Blog Section */}
      <section id="blog" className="py-24 border-y border-neutral-900">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <h2 className="heading-lg tracking-tight">Insights & Articles</h2>
              <p className="text-neutral-500 max-w-md">Thoughts on business analysis, technology trends, and personal growth.</p>
            </div>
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
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          >
            {blogs.map((blog) => (
              <motion.div
                key={blog.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -5 }}
                onClick={() => navigate(`/blog/${blog.id}`)}
                className="group glass-card overflow-hidden glass-card-hover flex flex-col shadow-2xl bg-white/[0.02] border-white/5 h-full transition-all cursor-pointer"
              >
                <div className="aspect-video bg-neutral-900 overflow-hidden border-b border-white/5">
                   <img 
                      src={blog.coverImage} 
                      alt={blog.title} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                   />
                </div>
                <div className="p-8 space-y-4 flex flex-col flex-grow">
                   <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{blog.date}</div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-2 leading-tight tracking-tight">
                    {blog.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed flex-grow line-clamp-3 font-light">
                    {blog.excerpt}
                  </p>
                  <div className="pt-4 text-xs font-bold text-white flex items-center gap-2 group-hover:gap-3 transition-all uppercase tracking-widest border-t border-white/5 w-full mt-auto">
                    Read Insights <ArrowRight size={14} className="text-cyan-400" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-12">
               <div className="space-y-6">
                 <h2 className="heading-lg tracking-tight">Direct Channel</h2>
                 <p className="text-slate-400 text-lg leading-relaxed font-light">
                   Currently seeking opportunities in <span className="text-cyan-400 font-bold">Business Analysis</span> and <span className="text-cyan-400 font-bold">IT Project Management</span>.
                 </p>
               </div>
               
               <div className="space-y-6">
                 <div className="flex items-center gap-6 group">
                   <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                     <Mail size={20} />
                   </div>
                   <div>
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Email</p>
                     <p className="text-white font-medium">{personalInfo.email}</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-6 group">
                   <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                     <Phone size={20} />
                   </div>
                   <div>
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Phone</p>
                     <p className="text-white font-medium">{personalInfo.phone}</p>
                   </div>
                 </div>
               </div>
            </div>

            <div className="glass-card p-10 bg-white/[0.02] relative overflow-hidden">
               <AnimatePresence mode="wait">
                 {status === 'success' ? (
                   <motion.div 
                     key="success"
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0, scale: 0.9 }}
                     className="h-full flex flex-col items-center justify-center text-center space-y-6 py-10"
                   >
                     <div className="w-20 h-20 bg-cyan-400/10 rounded-full flex items-center justify-center text-cyan-400">
                       <CheckCircle2 size={48} />
                     </div>
                     <div className="space-y-2">
                       <h3 className="text-2xl font-bold text-white">Transmission Successful</h3>
                       <p className="text-slate-400 font-light">Your message has been encoded and dispatched. I'll get back to you shortly.</p>
                     </div>
                     <button 
                       onClick={() => setStatus('idle')}
                       className="text-cyan-400 text-sm font-bold hover:underline"
                     >
                       Send another message
                     </button>
                   </motion.div>
                 ) : (
                   <motion.form 
                     key="form"
                     initial={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     onSubmit={handleSubmit} 
                     className="space-y-6"
                   >
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                       <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                         <input 
                            name="name"
                            type="text" 
                            required
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 focus:border-cyan-400 focus:outline-none transition-all text-white placeholder:text-slate-700" 
                            placeholder="e.g. John Doe" 
                          />
                       </div>
                       <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                         <input 
                            name="email"
                            type="email" 
                            required
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 focus:border-cyan-400 focus:outline-none transition-all text-white placeholder:text-slate-700" 
                            placeholder="name@company.com" 
                          />
                       </div>
                     </div>
                     <div className="space-y-2">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Message</label>
                       <textarea 
                          name="message"
                          rows={4} 
                          required
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-400 focus:outline-none transition-all text-white resize-none placeholder:text-slate-700" 
                          placeholder="Brief description of your query..."
                        />
                     </div>
                     <button 
                        disabled={status === 'submitting'}
                        className="w-full bg-cyan-500 text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all group uppercase tracking-widest text-xs"
                      >
                       {status === 'submitting' ? 'Transmitting...' : 'Transmit Message'} 
                       <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </button>
                     {status === 'error' && (
                       <p className="text-red-400 text-xs text-center">
                         There was an error. If this is your first time, please check your email to activate the form. 
                         Otherwise, contact me directly at {personalInfo.email}.
                       </p>
                     )}
                   </motion.form>
                 )}
               </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

