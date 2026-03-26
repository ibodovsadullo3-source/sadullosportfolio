import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Word = ({ word, scrollYProgress, start, end }) => {
  const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
  const y = useTransform(scrollYProgress, [start, end], [10, 0]);
  return <motion.span style={{ opacity, y, display: 'inline-block' }} className="text-white mr-[0.25em]">{word}</motion.span>
};

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end center"]
  });

  const text = "Specializing in high-end visual architectures and immersive digital experiences that blur the line between code and art.";
  const words = text.split(" ");
  
  return (
    <section ref={containerRef} className="relative w-full py-40 px-6 md:px-20 bg-[#050505] text-white overflow-hidden">
      {/* Heavy Glassmorphism blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <p className="text-3xl md:text-6xl leading-tight md:leading-snug font-semibold text-white/20 flex flex-wrap tracking-tight" style={{ fontFamily: 'var(--font-sans)' }}>
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            return <Word key={i} word={word} scrollYProgress={scrollYProgress} start={start} end={end} />
          })}
        </p>
        
        <div className="mt-40 grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} 
            className="p-10 md:p-14 rounded-[2.5rem] bg-white/[0.03] border border-white/[0.08] backdrop-blur-3xl shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <h3 className="font-mono text-xs tracking-widest uppercase text-[#a8a8ab] mb-8 relative z-10">Philosophy</h3>
            <p className="text-white/90 text-xl md:text-2xl leading-relaxed font-medium relative z-10 tracking-tight">
              Every interaction is a conversation. By combining motion physics, precise typography, and dark-mode aesthetics, I build interfaces that feel alive, tactical, and profoundly premium.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="p-10 md:p-14 rounded-[2.5rem] bg-white/[0.03] border border-white/[0.08] backdrop-blur-3xl shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <h3 className="font-mono text-xs tracking-widest uppercase text-[#a8a8ab] mb-8 relative z-10">Focus</h3>
            <ul className="text-white/90 text-xl md:text-2xl leading-relaxed space-y-6 font-medium relative z-10 tracking-tight">
              <li className="flex items-center gap-6"><div className="w-2 h-2 rounded-full bg-white/50" /> Interactive 3D Scrollytelling</li>
              <li className="flex items-center gap-6"><div className="w-2 h-2 rounded-full bg-white/50" /> Creative Frontend Engineering</li>
              <li className="flex items-center gap-6"><div className="w-2 h-2 rounded-full bg-white/50" /> Component Architecture</li>
              <li className="flex items-center gap-6"><div className="w-2 h-2 rounded-full bg-white/50" /> Interaction Design</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
