import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  className?: string;
  repeat?: number;
}

const Marquee: React.FC<MarqueeProps> = ({ text, className = "", repeat = 4 }) => {
  return (
    <div className="relative overflow-hidden w-full py-4 flex select-none pointer-events-none">
      <div className="animate-marquee flex whitespace-nowrap">
        {[...Array(repeat)].map((_, i) => (
          <span key={i} className={`mx-8 ${className}`}>
            {text}
          </span>
        ))}
      </div>
      <div className="animate-marquee flex whitespace-nowrap absolute top-4 left-0">
         {[...Array(repeat)].map((_, i) => (
          <span key={`clone-${i}`} className={`mx-8 ${className}`}>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;