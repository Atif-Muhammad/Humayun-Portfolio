import React, { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import { Activity, TrendingUp, Clock } from 'lucide-react';
import Container from '../ui/Container';

const AnimatedCounter = ({ value, duration = 2, suffix = "", prefix = "" }) => {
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

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
};

const MetricCard = ({ icon: Icon, value, suffix, prefix, title, description, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    whileHover={{ y: -5, transition: { duration: 0.3 } }}
    className="relative bg-[#0f0f0f] p-8 rounded-[2rem] border border-white/5 overflow-hidden group flex flex-col items-start min-h-[260px]"
  >
    {/* Decoration Pattern - Subtle Circles/Waves */}
    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -ml-12 -mb-12 pointer-events-none" />

    <div className="relative z-10 flex flex-col h-full w-full">
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors duration-500">
        <Icon size={20} className="text-white group-hover:text-accent transition-colors" />
      </div>
      
      <div className="flex flex-col mb-4">
        <p className="text-5xl font-black tracking-tighter mb-1 font-outfit">
          {prefix ? "" : (suffix === "+" ? "" : (suffix === "%" ? "+" : ""))}
          <AnimatedCounter value={value} suffix={suffix} prefix={prefix} />
        </p>
        <p className="text-white/20 font-bold uppercase tracking-[0.2em] text-[10px]">
          {title}
        </p>
      </div>

      <p className="text-white/40 text-[11px] leading-relaxed font-light mt-auto">
        {description}
      </p>
    </div>
  </motion.div>
);

const AboutOverlay = () => {
  const metrics = [
    {
      id: 1,
      icon: Activity,
      value: 300,
      suffix: "%",
      title: "MORE VIEWS",
      description: "High quality videos signal value to the algorithm. We optimize pacing to keep buyers watching."
    },
    {
      id: 2,
      icon: TrendingUp,
      value: 100,
      suffix: "M+",
      title: "VIEWS",
      description: "Organic views generated for our partner clients across TikTok, Reels, and YouTube Shorts."
    },
    {
      id: 3,
      icon: Clock,
      value: 28,
      prefix: "24-",
      suffix: "h",
      title: "TURNAROUND",
      description: "We move at the speed of social. Get your fully edited, QC-checked videos back in 1-2 business days."
    }
  ];

  return (
    <section id="about" className="py-24 bg-black border-b border-white/5">
      <Container className="max-w-[1600px] px-8 md:px-12 lg:px-16">
        <div className="mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/30 font-bold uppercase tracking-widest text-[10px] mb-2"
          >
            REAL RESULTS
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.85]"
          >
            Better Videos.<br />
            <span className="text-white/20">Better Sales.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
          {metrics.map((metric, index) => (
            <MetricCard key={metric.id} {...metric} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AboutOverlay;
