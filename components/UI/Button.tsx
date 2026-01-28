import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
  const baseClasses = "px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 ease-fluid border rounded-[2px]";
  
  const variants = {
    primary: "bg-accent text-white border-accent hover:bg-white hover:text-accent",
    outline: "bg-transparent text-ink border-ink hover:bg-ink hover:text-white"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variants[variant]} ${className || ''}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;