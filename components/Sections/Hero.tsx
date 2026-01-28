import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TRANSITION_FLUID } from '../../types';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const wordAnimation = {
    hidden: { y: "100%" },
    visible: { y: "0%", transition: { ...TRANSITION_FLUID, duration: 1.5 } }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-offWhite">
      {/* Animated Gradient Mesh Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] bg-[#E8E6E1] rounded-full mix-blend-multiply filter blur-[80px] animate-blob" />
        <div className="absolute top-[-10%] right-[-10%] w-[70vw] h-[70vw] bg-[#E0DDD8] rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-2000" />
        <div className="absolute bottom-[-20%] left-[20%] w-[70vw] h-[70vw] bg-[#EBE8E4] rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 w-full max-w-[1920px] px-6 md:px-12 flex flex-col justify-between h-full py-32 md:py-12">
        <div className="flex-1 flex items-center">
            <div className="w-full">
                <h1 className="text-[14vw] md:text-[11vw] leading-[0.85] font-bold tracking-tighter text-ink mix-blend-darken">
                    <div className="overflow-hidden">
                        <motion.span className="block" variants={wordAnimation} initial="hidden" animate="visible">
                            Fluid
                        </motion.span>
                    </div>
                    <div className="overflow-hidden flex items-baseline gap-4 md:gap-8">
                        <motion.span 
                            className="block font-serif font-normal italic text-accent" 
                            variants={wordAnimation} 
                            initial="hidden" 
                            animate="visible"
                            transition={{ delay: 0.1 }}
                        >
                            &
                        </motion.span>
                        <motion.span 
                            className="block text-transparent bg-clip-text bg-gradient-to-r from-ink via-charcoal to-ash" 
                            variants={wordAnimation} 
                            initial="hidden" 
                            animate="visible"
                            transition={{ delay: 0.2 }}
                        >
                            Precision
                        </motion.span>
                    </div>
                </h1>
            </div>
        </div>

        <motion.div 
            style={{ opacity }}
            className="flex justify-between items-end w-full"
        >
            <div className="hidden md:block max-w-sm">
                <p className="text-sm font-medium uppercase tracking-widest mb-4 text-accent">Manifesto</p>
                <p className="text-charcoal/80 leading-relaxed text-lg">
                    We navigate the space between <span className="text-ink font-medium">absolute chaos</span> and <span className="text-ink font-medium">rigid structure</span>, crafting digital experiences that feel organically inevitable.
                </p>
            </div>

            <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-center gap-4"
            >
                <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-ink to-transparent opacity-30" />
                <span className="text-xs uppercase tracking-widest text-ink/50 writing-vertical-rl">Scroll to Explore</span>
            </motion.div>
        </motion.div>
      </div>
      
      {/* Parallax Floating Elements */}
      <motion.div style={{ y: y1 }} className="absolute right-[10%] top-[20%] w-64 h-80 border border-ink/5 hidden md:block" />
      <motion.div style={{ y: y2 }} className="absolute left-[5%] bottom-[20%] w-48 h-48 bg-stone/50 backdrop-blur-sm hidden md:block rounded-full" />
    </section>
  );
};

export default Hero;