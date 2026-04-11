import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Button from '../ui/Button';
import Container from '../ui/Container';

const Hero = () => {
  const { scrollY } = useScroll();
  
  // High-end Parallax & Zoom Effects
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 2.5]); // Aggressive zoom-in
  const blur = useTransform(scrollY, [0, 300], ["blur(0px)", "blur(10px)"]); // Soften as we pass

  return (
    <section className="relative h-screen flex items-center justify-center bg-black pt-20 z-20">
      {/* Background Parallax Texture/Video */}
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute inset-0 z-0 opacity-60 pointer-events-none will-change-transform gpu"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black z-10" />
        {/* <img
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1600&q=80"
          alt="Hero Background"
          className="w-full h-full object-cover"
          decoding="async"
          loading="eager"
        /> */}
      </motion.div>

      <Container className="relative z-10 text-center">
        <motion.div
          style={{ scale, opacity, filter: blur }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="will-change-transform gpu"
        >
          {/* <p className="text-accent font-bold tracking-[0.5em] uppercase text-[10px] md:text-xs mb-8 drop-shadow-[0_0_10px_rgba(0,242,255,0.3)]">
            Graphic Designer & Video Editor
          </p> */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-10 leading-[0.85]">
            HIGH QUALITY<br />
            <span className="text-gradient">EDITS</span>
          </h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <p className="max-w-xl mx-auto text-white/50 text-lg md:text-xl font-light mb-12">
              We edit, you sell. If you’re an agency, we become your reliable white-label production team. Stop managing freelancers and eliminate missed deadlines forever.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Button onClick={() => document.getElementById('works').scrollIntoView({ behavior: 'smooth' })}>
                View Works
              </Button>
              <Button variant="outline" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                Let's Talk
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
