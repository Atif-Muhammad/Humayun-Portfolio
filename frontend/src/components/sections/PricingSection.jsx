import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';

const packages = [
  {
    name: "Starter",
    price: "500",
    description: "Perfect for single project highlights or quick social clips.",
    features: [
      "10 Professional Edits",
      "Color Grading",
      "Sound Design",
      "2 Revisions per edit",
      "48-hour Turnaround"
    ]
  },
  {
    name: "Pro",
    price: "900",
    popular: true,
    description: "Ideal for active creators needing consistent high-quality content.",
    features: [
      "20 Professional Edits",
      "Premium Color Grading",
      "Sound Design & Mixing",
      "Unlimited Revisions",
      "Priority Support",
      "Save $100"
    ]
  },
  {
    name: "Elite",
    price: "1300",
    description: "Full service production for high-stakes cinematic projects.",
    features: [
      "30 Professional Edits",
      "Advanced VFX Support",
      "Cinematic Soundscapes",
      "1-on-1 Strategy Calls",
      "Whitelabel Delivery",
      "Save $200"
    ]
  }
];

const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding bg-black min-h-screen flex flex-col justify-center border-t border-white/5">
      <Container>
        <div className="mb-20">
          <p className="text-accent font-bold tracking-widest uppercase text-xs mb-4">Pricing & Packages</p>
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter">FLEXIBLE<br /><span className="text-gradient">EDITION PLANS</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.4, 
                delay: index * 0.1,
                ease: [0.33, 1, 0.68, 1] 
              }}
              whileHover={{ y: -8, scale: pkg.popular ? 1.03 : 1.01 }}
              className={`relative glass flex flex-col h-full rounded-3xl border p-8 will-change-transform gpu transition-all duration-500 ${
                pkg.popular 
                  ? 'border-accent/40 shadow-[0_0_30px_rgba(0,242,255,0.1)] scale-[1.02] z-10' 
                  : 'border-white/5'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-black text-[8px] font-black uppercase px-3 py-1 rounded-full tracking-widest z-20">
                  Most Popular
                </div>
              )}
              
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-1">{pkg.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold font-outfit tracking-tighter">${pkg.price}</span>
                  <span className="text-white/20 text-[9px] uppercase tracking-widest font-medium">USD</span>
                </div>
              </div>

              <p className="text-white/40 text-[11px] font-light leading-relaxed mb-6">
                {pkg.description}
              </p>

              <div className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={12} className="text-accent/60" />
                    <span className="text-[11px] text-white/60 font-medium tracking-wide">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                <Button 
                  variant={pkg.popular ? 'primary' : 'outline'} 
                  fullWidth 
                  size="sm"
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                >
                  Choose {pkg.name}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Future Scalability Note */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mt-20 p-8 glass rounded-3xl border border-white/5 text-center max-w-2xl mx-auto"
        >
          <p className="text-white/40 text-sm italic font-light">
            Need a custom volume or long-term partnership? <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })} className="text-accent hover:underline cursor-pointer">Contact me</button> for a tailored proposal.
          </p>
        </motion.div>
      </Container>
    </section>
  );
};

export default PricingSection;
