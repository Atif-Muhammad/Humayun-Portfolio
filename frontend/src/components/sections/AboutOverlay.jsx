import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, animate, useInView } from 'framer-motion';
import Container from '../ui/Container';

const AnimatedCounter = ({ value, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        ease: "easeOut",
        onUpdate: (latest) => setCount(Math.floor(latest))
      });
      return () => controls.stop();
    }
  }, [value, isInView, duration]);

  return <span ref={ref}>{count}</span>;
};

const AboutOverlay = () => {
  const { scrollYProgress } = useScroll();
  const imageScale = useTransform(scrollYProgress, [0.1, 0.4], [1, 1.1]);

  return (
    <section id="about" className="py-16 bg-black min-h-[70vh] flex items-center overflow-hidden border-b border-white/5">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Image Shutter (Vertical) */}
          <motion.div
            initial={{ y: -60, opacity: 0, filter: "blur(10px)" }}
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden glass p-3 will-change-transform gpu max-w-sm mx-auto"
          >
             <div className="absolute inset-0 bg-accent/20 mix-blend-overlay z-10" />
             <motion.img 
                style={{ scale: imageScale }}
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" 
                alt="Humayun Profile" 
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-1000 gpu"
                decoding="async"
                loading="lazy"
             />
          </motion.div>

          {/* Text Shutter (Vertical) */}
          <motion.div
            initial={{ y: 60, opacity: 0, filter: "blur(10px)" }}
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="will-change-transform gpu pr-0 lg:pr-12"
          >
            <p className="text-accent font-bold tracking-widest uppercase text-[10px] mb-4">The Story So Far</p>
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold tracking-tighter mb-4 leading-[0.9]">
              EVOLVING<br />
              <span className="text-gradient">THROUGH MOTION</span>
            </h2>
            <div className="space-y-4 text-white/50 text-sm md:text-base font-light leading-relaxed">
              <p>
                My journey began in 2018, fueled by a obsession with how light and movement 
                interact to tell a story.
              </p>
              <p>
                As a hybrid creative specializing in both Graphic Design and Video Editing, 
                I bridge the gap between static brand identity and high-impact motion content.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-3xl font-bold font-outfit"><AnimatedCounter value={150} />+</p>
                <p className="text-[10px] uppercase tracking-widest text-white/30">Projects Delivered</p>
              </div>
              <div>
                <p className="text-3xl font-bold font-outfit"><AnimatedCounter value={50} />+</p>
                <p className="text-[10px] uppercase tracking-widest text-white/30">Global Clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default AboutOverlay;
