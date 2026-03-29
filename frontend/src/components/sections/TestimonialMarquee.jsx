import React from 'react';
import { motion } from 'framer-motion';
import Container from '../ui/Container';

const testimonials = [
  { name: "John Doe", role: "Art Director", content: "Humayun's vision transformed our brand into a visual masterpiece." },
  { name: "Sarah Smith", role: "YouTuber", content: "The best video editor I've worked with. Fast, creative, and professional." },
  { name: "Mike Johnson", role: "CEO, TechFlow", content: "Cinematic quality that truly captures our story essence." },
  { name: "Jane Wilson", role: "Marketing Lead", content: "Innovative designs and smooth transitions. A joy to collaborate with." },
  { name: "Aria Lee", role: "Content Creator", content: "My social media engagement skyrocketed after working with Humayun!" },
];

const TestimonialCard = ({ name, role, content }) => (
  <div className="flex-shrink-0 w-[400px] mx-4 p-8 glass rounded-3xl border border-white/10 hover:border-accent transition-colors duration-500">
    <p className="text-lg font-light text-white/70 italic mb-6">"{content}"</p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-blue-600 flex items-center justify-center text-xl font-bold">
        {name[0]}
      </div>
      <div>
        <h4 className="font-outfit font-bold">{name}</h4>
        <p className="text-xs uppercase tracking-widest text-white/40">{role}</p>
      </div>
    </div>
  </div>
);

const TestimonialMarquee = () => {
  // Triple the testimonials to ensure enough width for seamless looping
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-black overflow-hidden border-y border-white/5">
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-outfit font-bold tracking-tighter">CLIENT FEEDBACK</h2>
      </div>
      
      <div className="group flex relative overflow-hidden items-center">
        {/* Infinite Scrolling Container */}
        <div 
           className="flex animate-marquee-slow"
        >
          {duplicatedTestimonials.map((t, index) => (
            <TestimonialCard key={index} {...t} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-slow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee-slow {
          animation: marquee-slow 80s linear infinite;
          width: fit-content;
        }
        /* Bulletproof pause on hover and touch */
        .group:hover .animate-marquee-slow,
        .group:active .animate-marquee-slow {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
};

export default TestimonialMarquee;
