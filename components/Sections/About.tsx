import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TRANSITION_FLUID } from '../../types';
import Marquee from '../UI/Marquee';

const About: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "0%"]);

  return (
    <section id="about" ref={containerRef} className="py-24 md:py-40 bg-offWhite relative overflow-hidden">
      
      {/* Kinetic Typography Background */}
      <div className="absolute top-10 w-full opacity-5 pointer-events-none z-0">
         <Marquee text="Design without boundaries — " className="text-9xl font-bold uppercase" />
      </div>

      <div className="max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 md:gap-32 items-center">
            
            {/* Image Section (Left) */}
            <div className="w-full md:w-5/12 relative group">
                <motion.div 
                    style={{ y: imageY }}
                    className="relative aspect-[3/4] overflow-hidden bg-stone"
                >
                    <img 
                        src="https://picsum.photos/800/1200?grayscale&random=1" 
                        alt="Abstract Form" 
                        className="w-full h-full object-cover grayscale contrast-110 transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink/20 mix-blend-multiply" />
                </motion.div>
                
                {/* Floating caption */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -bottom-10 -right-10 bg-offWhite p-6 max-w-[200px] shadow-xl hidden md:block"
                >
                    <p className="text-xs text-charcoal leading-relaxed font-mono">
                        "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away."
                    </p>
                </motion.div>
            </div>

            {/* Content Section (Right - Overlapping) */}
            <motion.div 
                style={{ y: textY }}
                className="w-full md:w-7/12 md:-ml-24 z-20"
            >
                <div className="bg-offWhite/90 backdrop-blur-md p-8 md:p-16 border-l border-accent/20">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-6">
                        / 01 — Philosophy
                    </h2>
                    
                    <h3 className="text-4xl md:text-6xl font-medium text-ink mb-8 leading-[1.1] tracking-tight">
                        We sculpt silence <br/>
                        <span className="font-serif italic text-charcoal/60">into meaning.</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-charcoal/80 leading-relaxed">
                        <p>
                            In a digital landscape cluttered with noise, we choose clarity. 
                            Our process is reductive; we strip away the non-essential to reveal 
                            the core narrative of your brand.
                        </p>
                        <p>
                            We believe that motion is emotion. Every interaction, every transition 
                            is an opportunity to tell a story and guide the user's subconscious 
                            journey through the interface.
                        </p>
                    </div>

                    <div className="mt-12 flex gap-8">
                        <div>
                            <span className="block text-5xl font-light text-ink mb-1">08</span>
                            <span className="text-xs uppercase tracking-widest text-ash">Years of Silence</span>
                        </div>
                        <div>
                            <span className="block text-5xl font-light text-ink mb-1">42</span>
                            <span className="text-xs uppercase tracking-widest text-ash">Global Awards</span>
                        </div>
                    </div>
                </div>
            </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;