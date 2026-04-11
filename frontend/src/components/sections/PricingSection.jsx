import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Container from '../ui/Container';

const packages = [
  {
    name: "TRIAL",
    price: "50",
    period: "/one-time",
    description: "Experience the quality. Send us one raw property walkthrough.",
    features: [
      "1 High-Quality edit",
      "Unlimited Revisions",
      "48-72 Hour Turnaround",
      "QC specialist"
    ],
    cta: "SUBSCRIBE"
  },
  {
    name: "STARTER",
    price: "500",
    period: "/5 videos",
    description: "Perfect for the consistent agent listing 1-2 homes a month.",
    features: [
      "5 Videos ($100/video)",
      "Unlimited Revisions",
      "24-48hrs turnaround",
      "QC checked",
      "Private slack channel"
    ],
    cta: "SUBSCRIBE"
  },
  {
    name: "GROWTH",
    price: "800",
    period: "/10 videos",
    popular: true,
    description: "High volume for teams or agents dominating the neighborhood.",
    features: [
      "10 Videos ($80/video)",
      "Unlimited Revisions",
      "24-48hrs turnaround",
      "Dedicated Editor + QC",
      "Private Slack Channel"
    ],
    cta: "SUBSCRIBE"
  },
  {
    name: "AGENCY XL",
    price: "2250",
    period: "/30 videos",
    description: "Maximum scale for large agencies needing a full backend team.",
    features: [
      "30 Videos ($75/video)",
      "White Label Delivery",
      "Unlimited Revisions",
      "Dedicated Editor + QC",
      "Private slack channel",
      "Priority 24hr turnaround"
    ],
    cta: "BOOK ONBOARDING"
  }
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 bg-black border-t border-white/5">
      <Container>
        <div className="text-center mb-16">
          <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-[9px] mb-3">SCALABLE PACKAGES</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-6">Pricing for Scale</h2>
          <p className="max-w-xl mx-auto text-white/40 font-light leading-relaxed text-xs md:text-sm">
            From single listings to full agency support. Choose the volume that fits your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch max-w-[1400px] mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className={`relative flex flex-col bg-[#0f0f0f] rounded-[2rem] border p-7 transition-all duration-500 ${
                pkg.popular 
                  ? 'border-white shadow-[0_0_40px_rgba(255,255,255,0.05)] scale-[1.02] z-10' 
                  : 'border-white/5'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4 bg-white text-black text-[7px] font-black uppercase px-2 py-0.5 rounded-full tracking-widest z-20">
                  MOST POPULAR
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-[10px] font-bold text-white/40 tracking-widest mb-3 uppercase">{pkg.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black font-outfit tracking-tighter">${pkg.price}</span>
                  <span className="text-white/20 text-[9px] lowercase tracking-normal font-medium">{pkg.period}</span>
                </div>
              </div>

              <p className="text-white/40 text-[10px] font-light leading-relaxed mb-8">
                {pkg.description}
              </p>

              <div className="space-y-2.5 mb-10">
                {pkg.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <Check size={10} className={pkg.popular ? "text-white" : "text-white/20"} />
                    <span className={`text-[10px] font-light tracking-wide ${pkg.popular ? 'text-white/80' : 'text-white/40'}`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                <button 
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-3.5 rounded-xl text-[9px] font-black tracking-[0.2em] transition-all duration-300 uppercase ${
                    pkg.popular 
                      ? 'bg-white text-black hover:bg-white/90' 
                      : 'border border-white/10 text-white hover:bg-white/5'
                  }`}
                >
                  {pkg.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PricingSection;
