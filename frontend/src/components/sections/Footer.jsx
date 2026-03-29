import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ExternalLink, Globe } from 'lucide-react';
import Container from '../ui/Container';

const Footer = () => {
  return (
    <footer id="contact" className="py-20 bg-black border-t border-white/5">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <div className="flex flex-col gap-6">
             <h2 className="text-4xl font-outfit font-semibold tracking-tighter">LET'S START A<br /><span className="text-accent underline decoration-stone-800">PROJECT</span></h2>
             <p className="text-white/40 max-w-sm">I'm always open to new challenges and creative collaborations. Feel free to reach out.</p>
             <a href="mailto:hello@humayun.com" className="group text-2xl md:text-4xl font-semibold transition-colors hover:text-accent flex items-center gap-4">
                hello@humayun.com
                <motion.span whileHover={{ x: 5, y: -5 }}>
                  <ExternalLink size={32} />
                </motion.span>
             </a>
          </div>

          <div className="grid grid-cols-2 gap-20">
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-black uppercase tracking-widest text-white/40">Socials</h4>
              <ul className="flex flex-col gap-2 font-medium">
                <li><a href="#" className="hover:text-accent flex items-center gap-2">Instagram <Globe size={14} /></a></li>
                <li><a href="#" className="hover:text-accent flex items-center gap-2">Twitter <Globe size={14} /></a></li>
                <li><a href="#" className="hover:text-accent flex items-center gap-2">LinkedIn <Globe size={14} /></a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-widest text-white/20 uppercase font-black">
           <p>© 2026 HUMAYUN PORTFOLIO</p>
           <p>MADE WITH PASSION & PIXELS</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
