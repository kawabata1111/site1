import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink text-offWhite pt-32 pb-8 relative overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
            <div className="max-w-md">
                <a href="#" className="text-3xl font-bold tracking-tighter text-white mb-8 block">
                    F/P<span className="text-accent">.</span>
                </a>
                <p className="text-stone/60 leading-relaxed text-lg">
                    We are a digital design agency crafting experiences that blend 
                    fluid aesthetics with engineering precision.
                </p>
            </div>

            <div className="flex gap-16 md:gap-32">
                <ul className="space-y-4">
                    <li className="text-xs uppercase tracking-widest text-ash mb-4">Explore</li>
                    {['About', 'Services', 'Works', 'Contact'].map(item => (
                        <li key={item}>
                            <a href={`#${item.toLowerCase()}`} className="text-lg hover:text-accent transition-colors">{item}</a>
                        </li>
                    ))}
                </ul>
                <ul className="space-y-4">
                    <li className="text-xs uppercase tracking-widest text-ash mb-4">Connect</li>
                    {['Instagram', 'Twitter', 'LinkedIn', 'Behance'].map(item => (
                        <li key={item}>
                            <a href="#" className="text-lg hover:text-accent transition-colors">{item}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-stone/40">© 2024 Fluid Precision. All Rights Reserved.</p>
            <button 
                onClick={scrollToTop}
                className="group flex items-center gap-2 text-sm text-white hover:text-accent transition-colors"
            >
                Back to Top
                <span className="p-2 border border-white/20 rounded-full group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-all">
                    <ArrowUp size={14} />
                </span>
            </button>
        </div>

        {/* Giant Footer Text */}
        <div className="mt-24 w-full overflow-hidden select-none pointer-events-none opacity-20">
             <h1 className="text-[18vw] leading-[0.75] font-bold text-center tracking-tighter text-stone">
                PRECISION
             </h1>
        </div>
      </div>
    </footer>
  );
};

export default Footer;