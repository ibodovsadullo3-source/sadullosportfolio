import React from 'react';
import { motion, useMotionValue, useTransform, useSpring, useMotionTemplate } from 'framer-motion';

const Card = ({ title, description, idx }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    
    // For Tilt
    const xPct = clientX / width - 0.5;
    const yPct = clientY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
    
    // For Spotlight
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    mouseX.set(-1000);
    mouseY.set(-1000);
  };

  const background = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.1), transparent 80%)`;

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="magnetic-hover relative h-96 w-full rounded-[2.5rem] bg-white/[0.04] border border-white/[0.08] backdrop-blur-3xl p-10 flex flex-col justify-between overflow-hidden cursor-none group transition-transform duration-500 hover:scale-[1.02]"
    >
      {/* Dynamic Spotlight */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{ background }}
      />
      
      <div style={{ transform: "translateZ(30px)" }} className="relative z-10 pointer-events-none">
        <div className="font-mono text-sm tracking-widest text-[#a8a8ab] mb-4">0{idx + 1}</div>
        <h3 className="text-3xl md:text-4xl font-semibold text-white mb-6 tracking-tight leading-tight">{title}</h3>
      </div>
      
      <div style={{ transform: "translateZ(20px)" }} className="relative z-10 pointer-events-none">
        <p className="text-[#a8a8ab] text-lg leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

export default function Services() {
  const servicesData = [
    { title: "Creative Development", description: "Building rich, interactive web experiences with WebGL, Framer Motion, and precise performance optimization." },
    { title: "UI/UX Design", description: "Crafting premium user interfaces characterized by deep darkness, subtle glows, and flawless modern typography." },
    { title: "Motion Engineering", description: "Bringing static layouts to life with fluid animations, scroll-triggered logic, and physics-based interactions." },
  ];

  return (
    <section className="relative w-full py-40 px-6 md:px-20 bg-[#050505] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl font-semibold mb-20 tracking-tighter"
        >
          Expertise.
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ perspective: 1200 }}>
          {servicesData.map((service, idx) => (
            <Card key={idx} idx={idx} title={service.title} description={service.description} />
          ))}
        </div>
      </div>
    </section>
  );
}
