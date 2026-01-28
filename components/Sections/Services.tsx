import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Service, TRANSITION_FLUID } from '../../types';

const services: Service[] = [
  {
    id: 1,
    title: 'Brand Identity',
    description: 'Visual systems that communicate core values without saying a word.',
    tags: ['Strategy', 'Typography', 'Art Direction']
  },
  {
    id: 2,
    title: 'Digital Experience',
    description: 'Immersive websites and applications designed for human intuition.',
    tags: ['UI/UX', 'Development', 'Motion']
  },
  {
    id: 3,
    title: 'Content Creation',
    description: 'Narrative-driven content that resonates with your audience.',
    tags: ['Photography', '3D Visuals', 'Copywriting']
  },
  {
    id: 4,
    title: 'Spatial Design',
    description: 'Bridging the physical and digital worlds through interactive installations.',
    tags: ['AR/VR', 'Exhibition', 'Environment']
  },
];

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState<number | null>(null);

  return (
    <section id="services" className="py-32 bg-ink text-offWhite relative overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
        
        <div className="mb-24 flex items-end justify-between border-b border-white/10 pb-8">
            <h2 className="text-4xl md:text-5xl font-bold">Capabilities</h2>
            <span className="hidden md:block text-xs uppercase tracking-widest text-stone/50">
                / 02 — What we do
            </span>
        </div>

        <div className="flex flex-col">
            {services.map((service) => (
                <div 
                    key={service.id}
                    className="group relative border-b border-white/10 last:border-none"
                    onMouseEnter={() => setActiveService(service.id)}
                    onMouseLeave={() => setActiveService(null)}
                >
                    <div className="py-12 md:py-16 flex flex-col md:flex-row md:items-baseline justify-between transition-all duration-500 group-hover:px-4">
                        <div className="md:w-1/3 mb-4 md:mb-0">
                            <h3 className="text-3xl md:text-5xl font-light group-hover:text-accent transition-colors duration-300">
                                {service.title}
                            </h3>
                        </div>
                        
                        <div className="md:w-1/3 mb-6 md:mb-0 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                            <p className="leading-relaxed max-w-sm">{service.description}</p>
                        </div>

                        <div className="md:w-1/4 flex items-center justify-between md:justify-end gap-4">
                            <div className="flex gap-2 text-xs uppercase tracking-wider text-stone/50">
                                {service.tags.map((tag, i) => (
                                    <span key={i} className="border border-white/10 px-2 py-1 rounded-full">{tag}</span>
                                ))}
                            </div>
                            <motion.div
                                initial={{ x: -10, opacity: 0 }}
                                animate={{ x: activeService === service.id ? 0 : -10, opacity: activeService === service.id ? 1 : 0 }}
                            >
                                <ArrowRight className="text-accent" />
                            </motion.div>
                        </div>
                    </div>
                    
                    {/* Hover Background Reveal (Mobile friendly fallback included in layout) */}
                    <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: activeService === service.id ? '100%' : '0%' }}
                        transition={{ duration: 0.4, ease: 'circOut' }}
                        className="absolute bottom-0 left-0 w-1 bg-accent/50 hidden md:block"
                    />
                </div>
            ))}
        </div>
      </div>
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-accent rounded-full opacity-[0.03] blur-[120px] pointer-events-none" />
    </section>
  );
};

export default Services;