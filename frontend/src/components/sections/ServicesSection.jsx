import React from 'react';
import { motion } from 'framer-motion';
import { Video, Palette, Play, Share2, Camera, Layers } from 'lucide-react';
import Container from '../ui/Container';

const services = [
  {
    icon: <Video className="text-accent" size={32} />,
    title: "Cinematic Video Editing",
    description: "High-end post-production for commercials, short films, and documentaries. Focus on storytelling and rhythm.",
    deliverables: ["Color Grading", "Sound Design", "VFX & Compositing"]
  },
  {
    icon: <Palette className="text-accent" size={32} />,
    title: "Brand Identity Design",
    description: "Crafting unique visual identities that resonate. Logos, typography, and comprehensive brand guidelines.",
    deliverables: ["Logo Design", "Style Guides", "Print Materials"]
  },
  {
    icon: <Layers className="text-accent" size={32} />,
    title: "Motion Graphics",
    description: "Bringing static designs to life with dynamic animations and visual effects that capture attention.",
    deliverables: ["Animated Logos", "Title Sequences", "Explainer Videos"]
  },
  {
    icon: <Share2 className="text-accent" size={32} />,
    title: "Social Media Strategy",
    description: "Tailored content for modern platforms. Short-form videos and graphics optimized for engagement.",
    deliverables: ["Reels & TikToks", "Ad Campaigns", "Asset Libraries"]
  }
];

const ServiceCard = ({ icon, title, description, deliverables, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ 
      duration: 0.4, 
      delay: index * 0.1,
      ease: [0.33, 1, 0.68, 1] 
    }}
    whileHover={{ y: -5, scale: 1.01 }}
    className="glass p-10 rounded-3xl border border-white/10 hover:border-accent/50 transition-all duration-500 group will-change-transform gpu"
  >
    <div className="mb-8 p-4 w-fit rounded-2xl bg-white/5 group-hover:bg-accent/10 transition-colors duration-500">
      {icon}
    </div>
    <h3 className="text-2xl font-bold font-outfit mb-4">{title}</h3>
    <p className="text-white/50 font-light leading-relaxed mb-8">
      {description}
    </p>
    <div className="space-y-3">
      {deliverables.map((item, i) => (
        <div key={i} className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-white/30">
          <div className="w-1 h-1 rounded-full bg-accent" />
          {item}
        </div>
      ))}
    </div>
  </motion.div>
);

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-black min-h-screen flex flex-col justify-center">
      <Container>
        <div className="mb-20">
          <p className="text-accent font-black tracking-widest uppercase text-xs mb-4">What I Offer</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">PREMIUM<br /><span className="text-gradient">SERVICES</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;
