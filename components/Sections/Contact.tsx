import React from 'react';
import { motion } from 'framer-motion';
import Button from '../UI/Button';
import { TRANSITION_FLUID } from '../../types';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 md:py-48 bg-stone relative overflow-hidden">
      
      {/* Decorative large text */}
      <div className="absolute top-0 right-0 opacity-[0.03] select-none pointer-events-none">
          <span className="text-[40vw] leading-none font-serif italic">@</span>
      </div>

      <div className="max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
          
          <div className="sticky top-32">
            <motion.h2 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={TRANSITION_FLUID}
              className="text-6xl md:text-8xl font-bold text-ink mb-12 tracking-tighter"
            >
              Let's craft <br/>
              <span className="text-outline-light md:text-outline text-ink">the future.</span>
            </motion.h2>
            
            <div className="space-y-12">
              <div className="flex flex-col gap-2">
                <h4 className="text-xs uppercase tracking-widest text-ash">New Business</h4>
                <a href="mailto:hello@fluidprecision.com" className="text-2xl md:text-3xl text-ink hover:text-accent transition-colors underline decoration-charcoal/20 hover:decoration-accent underline-offset-8">hello@fluidprecision.com</a>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-ash mb-2">Tokyo</h4>
                    <p className="text-charcoal text-lg">
                      Minami-Aoyama 5-10-1<br/>
                      Minato-ku, Tokyo
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-ash mb-2">Social</h4>
                    <div className="flex flex-col gap-1 text-lg">
                        <a href="#" className="hover:text-accent transition-colors">Instagram ↗</a>
                        <a href="#" className="hover:text-accent transition-colors">Twitter ↗</a>
                        <a href="#" className="hover:text-accent transition-colors">LinkedIn ↗</a>
                    </div>
                  </div>
              </div>
            </div>
          </div>

          <motion.form 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ ...TRANSITION_FLUID, delay: 0.2 }}
            className="flex flex-col space-y-16 bg-offWhite p-8 md:p-16 shadow-2xl shadow-stone/50"
          >
             <div className="space-y-2">
                <p className="text-2xl font-serif italic text-accent mb-8">Tell us about you.</p>
             </div>

            {['Name', 'Email', 'Company'].map((field) => (
                <div key={field} className="group relative">
                <input 
                    type={field === 'Email' ? 'email' : 'text'} 
                    id={field.toLowerCase()} 
                    placeholder=" "
                    className="block w-full bg-transparent border-b-2 border-stone py-4 text-xl text-ink focus:outline-none focus:border-accent transition-colors peer"
                />
                <label 
                    htmlFor={field.toLowerCase()} 
                    className="absolute left-0 top-4 text-ash text-lg transition-all duration-300 peer-focus:-top-6 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs uppercase tracking-widest"
                >
                    Your {field}
                </label>
                </div>
            ))}

            <div className="group relative">
              <textarea 
                id="message" 
                rows={4}
                placeholder=" "
                className="block w-full bg-transparent border-b-2 border-stone py-4 text-xl text-ink focus:outline-none focus:border-accent transition-colors resize-none peer"
              />
              <label 
                htmlFor="message" 
                className="absolute left-0 top-4 text-ash text-lg transition-all duration-300 peer-focus:-top-6 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs uppercase tracking-widest"
              >
                Project Details
              </label>
            </div>

            <div className="pt-4 flex justify-end">
              <Button className="w-full md:w-auto">Submit Inquiry</Button>
            </div>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;