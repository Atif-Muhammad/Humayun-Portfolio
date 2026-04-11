import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Layers, Volume2, ShieldCheck } from 'lucide-react';
import Container from '../ui/Container';

const ProcessSection = () => {
  const features = ["24H TURNAROUND", "WHITE LABEL", "SCALABLE"];

  const steps = [
    { 
      number: "01", 
      title: "The Hook", 
      desc: "Visual and audio pattern interrupts in the first 3 seconds.",
      icon: <Zap size={20} className="text-white" />
    },
    { 
      number: "02", 
      title: "Motion Design", 
      desc: "Custom animations and dynamic captions.",
      icon: <Layers size={20} className="text-white" />
    },
    { 
      number: "03", 
      title: "Sound Engineering", 
      desc: "SFX and pacing that keeps the viewer immersed.",
      icon: <Volume2 size={20} className="text-white" />
    },
    { 
      number: "04", 
      title: "Quality Control", 
      desc: "Every video passes a strict internal review.",
      icon: <ShieldCheck size={20} className="text-white" />
    }
  ];

  return (
    <section id="process" className="py-32 bg-black border-t border-white/5 overflow-hidden">
      {/* Top Feature Bar */}
      <div className="pb-12 mb-20">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {features.map((feature, i) => (
              <React.Fragment key={feature}>
                <span className="text-[10px] md:text-xs font-medium tracking-[0.4em] text-white/30 uppercase">
                  {feature}
                </span>
                {i < features.length - 1 && (
                  <div className="w-1 h-1 rounded-full bg-accent/20" />
                )}
              </React.Fragment>
            ))}
          </div>
        </Container>
      </div>

      <Container className="text-center relative max-w-[1600px] px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ filter: "blur(15px)", opacity: 0, scale: 0.95 }}
          whileInView={{ filter: "blur(0px)", opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2, margin: "-50px" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="will-change-transform gpu"
        >
          <p className="text-accent text-[10px] md:text-xs font-black uppercase tracking-[0.3em] mb-8">
            OUR PROCESS
          </p>
          
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold tracking-tighter mb-10 leading-[0.85]">
            Engineered for<br />
            <span className="text-white/20">Retention.</span>
          </h2>

          <p className="max-w-2xl mx-auto text-white/50 text-base md:text-lg font-light leading-relaxed mb-24">
            We don't just "edit." We use a 4-step system designed to stop the scroll 
            and keep potential buyers watching.
          </p>
        </motion.div>

        {/* Process Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ 
                scale: 1.04,
                zIndex: 10,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="relative bg-black p-8 rounded-[2rem] border border-white/10 hover:border-accent/40 transition-all duration-500 text-left group flex flex-col items-start min-h-[200px] cursor-pointer overflow-hidden will-change-transform gpu"
            >
              {/* Glass Shine Effect */}
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0">
                <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-25deg]" />
              </div>

              <div className="relative z-10 w-full h-full flex flex-col items-start">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-accent/10 transition-colors">
                  {step.icon}
                </div>
                <span className="text-white/20 font-bold font-outfit text-[10px] uppercase tracking-widest mb-4">
                  {step.number}
                </span>
                <h3 className="text-2xl font-bold mb-6 tracking-tight text-white">{step.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed font-light mt-auto">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ProcessSection;
