import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Work } from '../../types';

const works: Work[] = [
  { id: 1, title: 'Mono Housing', category: 'Architecture', year: '2023', image: 'https://picsum.photos/800/600?random=1' },
  { id: 2, title: 'Aeon Tech', category: 'Web Platform', year: '2023', image: 'https://picsum.photos/800/600?random=2' },
  { id: 3, title: 'Lumina', category: 'Rebranding', year: '2024', image: 'https://picsum.photos/800/600?random=3' },
  { id: 4, title: 'Nordic Stay', category: 'App Design', year: '2024', image: 'https://picsum.photos/800/600?random=4' },
  { id: 5, title: 'Carbon', category: 'Sustainability', year: '2024', image: 'https://picsum.photos/800/600?random=5' },
];

const WorkCard: React.FC<{ work: Work }> = ({ work }) => {
    // Parallax effect for image inside card
    const ref = useRef(null);
    const { scrollXProgress } = useScroll({ target: ref, axis: "x", offset: ["start end", "end start"] });
    const x = useTransform(scrollXProgress, [0, 1], ["-15%", "15%"]);

    return (
        <motion.div 
            ref={ref}
            className="flex-none w-[85vw] md:w-[600px] snap-center cursor-pointer group"
        >
            <div className="relative aspect-[16/10] overflow-hidden bg-stone mb-8">
                {/* Parallax Image */}
                <motion.div style={{ x }} className="w-[130%] h-full absolute left-[-15%] top-0">
                    <img 
                        src={`${work.image}&grayscale`} 
                        alt={work.title}
                        className="w-full h-full object-cover grayscale contrast-110 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                    />
                </motion.div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Floating "View" Button */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-accent/90 backdrop-blur rounded-full flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out z-10">
                    <span className="text-white text-xs uppercase tracking-widest font-bold">View</span>
                </div>
            </div>

            <div className="flex justify-between items-end border-b border-charcoal/20 pb-4 group-hover:border-accent transition-colors duration-500">
                <div>
                    <span className="text-xs text-accent uppercase tracking-widest block mb-2">{work.category}</span>
                    <h3 className="text-3xl md:text-4xl font-medium text-ink">{work.title}</h3>
                </div>
                <span className="text-sm font-serif italic text-ash">{work.year}</span>
            </div>
        </motion.div>
    );
}

const Works: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="works" className="py-32 bg-offWhite overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-6 md:px-12 mb-16 flex items-end justify-between">
        <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 block">/ 03 — Featured Works</span>
            <h2 className="text-4xl md:text-6xl font-bold text-ink">Selected Cases</h2>
        </div>
        <div className="hidden md:flex gap-4">
            <button className="w-12 h-12 border border-charcoal/20 rounded-full flex items-center justify-center hover:bg-ink hover:text-white transition-colors">←</button>
            <button className="w-12 h-12 border border-charcoal/20 rounded-full flex items-center justify-center hover:bg-ink hover:text-white transition-colors">→</button>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="flex space-x-8 md:space-x-16 overflow-x-auto pb-12 px-6 md:px-12 no-scrollbar snap-x snap-mandatory"
      >
        {works.map((work) => (
          <WorkCard key={work.id} work={work} />
        ))}
        <div className="flex-none w-[10vw]" />
      </div>
    </section>
  );
};

export default Works;