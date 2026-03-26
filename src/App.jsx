import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import MagneticCursor from './components/MagneticCursor';
import Contact from './components/Contact';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="bg-[#050505] min-h-screen selection:bg-white/20 selection:text-white">
      {/* Custom Cursor */}
      <div className="hidden md:block">
        <MagneticCursor />
      </div>

      <Hero />
      <About />
      <Services />
      <Contact />

      <footer className="w-full py-16 border-t border-white/[0.05] flex flex-col items-center justify-center bg-[#050505]">
        <div className="mb-8 font-black text-3xl tracking-tighter text-white/90" style={{ fontFamily: 'var(--font-sans)' }}>
          SADULLO
        </div>
        <p className="font-mono text-xs tracking-widest text-white/40 uppercase">
          © {new Date().getFullYear()} Sadullo. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
