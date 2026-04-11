import React from 'react';
import { motion } from 'framer-motion';
import { Building2, User } from 'lucide-react';
import Container from '../ui/Container';

const ClientTypesSection = () => {
  const clients = [
    {
      badge: "For Teams",
      icon: <Building2 size={14} />,
      title: "Agencies & Teams",
      desc: "Consistent branding for your entire office. We can handle volume, so every agent on your team looks professional.",
      delay: 0.1
    },
    {
      badge: "For Individuals",
      icon: <User size={14} />,
      title: "Solo Agents",
      desc: "Build your personal brand. You just film the tour, and we will make you look like a top producer online.",
      delay: 0.2
    }
  ];

  return (
    <section className="py-24 bg-black overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clients.map((client, i) => (
            <motion.div
              key={client.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: client.delay }}
              viewport={{ once: false, amount: 0.2 }}
              whileHover={{ 
                scale: 1.02,
                zIndex: 10
              }}
              className="group relative p-8 md:p-10 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-accent/30 transition-all duration-500 overflow-hidden cursor-default"
            >
                {/* Glow Effect */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors duration-700 pointer-events-none" />
                
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 mb-8">
                    <span className="text-white/60">{client.icon}</span>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-white/80">{client.badge}</span>
                </div>

                <h3 className="text-xl md:text-3xl font-bold mb-4 tracking-tight text-white group-hover:text-accent transition-colors duration-500">
                    {client.title}
                </h3>
                
                <p className="text-white/40 text-sm md:text-base leading-relaxed font-light max-w-xs">
                    {client.desc}
                </p>

                {/* Subtle shine on hover */}
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none">
                    <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-25deg]" />
                </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ClientTypesSection;
