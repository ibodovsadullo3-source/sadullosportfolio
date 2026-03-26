import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FRAME_COUNT = 81;

export default function Hero() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const titleOpacity = useTransform(scrollYProgress, [0.3, 0.7], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0.3, 0.7], [1, 1.5]);
  const titleBlur = useTransform(scrollYProgress, [0.3, 0.7], ["blur(0px)", "blur(20px)"]);
  const letterSpacing = useTransform(scrollYProgress, [0.3, 0.7], ["-0.05em", "0.2em"]);
  const overlayOpacity = useTransform(scrollYProgress, [0.6, 1], [0, 1]);
  
  // Preload images
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages = [];
      const promises = [];
      
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        const num = i.toString().padStart(2, '0');
        img.src = `/frames/frame_${num}.webp`;
        promises.push(
          new Promise((resolve) => {
            img.onload = () => resolve(img);
            img.onerror = () => resolve(img); // resolve anyway on error
          })
        );
      }
      
      const results = await Promise.all(promises);
      setImages(results);
      setLoaded(true);
    };

    preloadImages();
  }, []);

  const renderFrame = useCallback((index) => {
    if (!images[index] || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = images[index];
    
    // Fit image to canvas maintaining aspect ratio (cover)
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, img.width, img.height,
                  centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
  }, [images]);

  // Handle Resize
  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Re-render current frame on resize
        const currentProgress = scrollYProgress.get();
        const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(currentProgress * FRAME_COUNT));
        renderFrame(frameIndex);
      }
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas(); // Initial setup
    
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [renderFrame, scrollYProgress]);

  // Handle Scroll updates
  useEffect(() => {
    if (!loaded) return;
    
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(latest * FRAME_COUNT));
      renderFrame(frameIndex);
    });
    
    // Initial render
    renderFrame(0);
    
    return () => unsubscribe();
  }, [loaded, scrollYProgress, renderFrame]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Canvas for Scrollytelling */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-0 w-full h-full object-cover"
        />

        {/* Apple-like Glass overlay appearing at the end of scroll to transition to next section */}
        <motion.div 
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-[#050505]/50 to-[#050505] pointer-events-none backdrop-blur-sm"
        />
        
        {/* Loading State Overlay */}
        {!loaded && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#050505] text-white">
            <span className="font-mono text-sm tracking-widest uppercase animate-pulse">Loading Experience...</span>
          </div>
        )}

        {/* Hero Content */}
        <motion.div 
          style={{ 
            opacity: titleOpacity, 
            scale: titleScale,
            filter: titleBlur,
          }}
          className="relative z-30 pointer-events-none flex flex-col items-center justify-center mix-blend-difference"
        >
          <motion.h1 
            style={{ letterSpacing, fontFamily: 'var(--font-sans)' }}
            className="text-6xl md:text-9xl font-black text-white"
          >
            SADULLO
          </motion.h1>
          <p className="mt-6 text-[#a8a8ab] font-mono tracking-widest text-sm uppercase">Creative Developer & Designer</p>
        </motion.div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 text-white/50 animate-bounce mix-blend-difference">
          <p className="font-mono text-xs tracking-widest uppercase">Scroll Down</p>
        </div>
      </div>
    </section>
  );
}
