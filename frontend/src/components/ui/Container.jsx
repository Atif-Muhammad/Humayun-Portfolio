import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Container = ({ children, className }) => {
  return (
    <div className={twMerge('max-w-7xl mx-auto px-6 md:px-12 lg:px-24', className)}>
      {children}
    </div>
  );
};

export default Container;
