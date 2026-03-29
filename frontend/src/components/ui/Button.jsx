import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, variant = 'primary', className, ...props }) => {
  const variants = {
    primary: 'bg-white text-black hover:bg-white/90',
    outline: 'border border-white/20 text-white hover:bg-white hover:text-black',
    ghost: 'text-white hover:bg-white/10',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      className={twMerge(
        'px-6 py-3 rounded-full font-medium transition-all duration-300 font-outfit uppercase tracking-wider text-sm flex items-center justify-center gap-2',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
