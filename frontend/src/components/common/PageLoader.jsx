import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PageLoader = ({ onComplete }) => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    let isLoaded = false;
    
    // Check if page is already loaded
    if (document.readyState === 'complete') {
      isLoaded = true;
    }

    const handleLoad = () => {
      isLoaded = true;
    };

    window.addEventListener('load', handleLoad);

    const interval = setInterval(() => {
      setCounter(prev => {
        // Slow down as we approach 90% if not yet loaded
        if (!isLoaded && prev >= 90) return 90;
        
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800); // Slight delay for the 100% to be seen
          return 100;
        }
        
        // Dynamic increment speed
        const increment = isLoaded ? 5 : 1; 
        return Math.min(100, prev + increment);
      });
    }, 30);

    return () => {
      window.removeEventListener('load', handleLoad);
      clearInterval(interval);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
    >
      <div className="relative">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-8xl md:text-[12rem] font-bold tracking-tighter text-white/5"
        >
          {counter}%
        </motion.h1>
        <div className="absolute inset-0 flex items-center justify-center">
           <motion.div
             initial={{ scaleX: 0 }}
             animate={{ scaleX: counter / 100 }}
             className="w-full h-[1px] bg-accent origin-left"
           />
        </div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-xs font-bold uppercase tracking-[1em] text-accent"
      >
        Loading Experiences
      </motion.p>
    </motion.div>
  );
};

export default PageLoader;
