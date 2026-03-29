import React, { useEffect } from 'react';
import ServicesSection from '../components/sections/ServicesSection';
import { motion } from 'framer-motion';

const Services = () => {
  // Ensure we start at the top if accessed as a separate page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-black pt-20"
    >
      <ServicesSection />
    </motion.div>
  );
};

export default Services;
