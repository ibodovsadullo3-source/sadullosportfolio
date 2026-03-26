import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative w-full py-40 px-6 md:px-20 bg-[#050505] text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl font-black mb-20 tracking-tighter"
        >
          Let's Talk.
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between"
          >
            <div>
              <p className="text-xl md:text-3xl text-white/80 font-medium leading-relaxed mb-12 max-w-lg tracking-tight">
                I'm currently opening my schedule for new freelance opportunities and exciting collaborations.
              </p>
              
              <div className="space-y-8 font-mono text-sm tracking-widest uppercase">
                <a href="mailto:hello@sadullo.com" className="magnetic-hover flex items-center gap-6 text-[#a8a8ab] hover:text-white transition-colors w-fit group">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <Mail strokeWidth={1.5} className="w-5 h-5" />
                  </div>
                  <span>hello@sadullo.com</span>
                </a>
                <div className="flex items-center gap-6 text-[#a8a8ab]">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                    <MapPin strokeWidth={1.5} className="w-5 h-5" />
                  </div>
                  <span>Available Worldwide</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-20 flex gap-6">
              <a href="#" className="magnetic-hover w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="magnetic-hover w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="#" className="magnetic-hover w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="p-10 md:p-14 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.08] backdrop-blur-3xl shadow-2xl flex flex-col gap-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex flex-col gap-2 relative">
              <label className="font-mono text-xs tracking-widest text-[#a8a8ab] uppercase ml-6">What's your name?</label>
              <input 
                type="text" 
                placeholder="John Doe *" 
                required
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs tracking-widest text-[#a8a8ab] uppercase ml-6">What's your email?</label>
              <input 
                type="email" 
                placeholder="john@doe.com *" 
                required
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs tracking-widest text-[#a8a8ab] uppercase ml-6">Tell me about your project</label>
              <textarea 
                placeholder="Hello Sadullo, can you help me with... *" 
                required
                rows={4}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all resize-none"
              />
            </div>

            <button 
              type="submit"
              className="magnetic-hover mt-4 w-full bg-white text-black font-semibold tracking-tight text-lg rounded-2xl py-5 flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform active:scale-95 group"
            >
              <span>Send Message</span>
              <ArrowUpRight strokeWidth={2.5} className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
