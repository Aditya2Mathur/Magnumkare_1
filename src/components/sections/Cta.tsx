'use client';

import { motion } from 'framer-motion';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function Cta() {
  return (
    <section id="contact" className="py-40 bg-[#050505] relative overflow-hidden">
      {/* Intense animated gradient glow background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="w-[800px] h-[800px] bg-gradient-to-tr from-accent-blue/30 via-accent-violet/30 to-accent-cyan/30 rounded-full filter blur-[150px] opacity-60"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center glass-panel p-6 sm:p-12 md:p-24 rounded-[2rem] sm:rounded-[3rem] border border-white/10 dark:border-white/20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-6 md:mb-8"
          >
            Ready to scale <br />
            <span className="text-gradient">exponentially?</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-xl text-white/70 mb-8 md:mb-12 max-w-2xl mx-auto"
          >
            Stop losing revenue to outdated systems and inefficient marketing. Let's build your AI-powered growth engine today.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6"
          >
            <MagneticButton>
              <Link
                href="#"
                className="group relative inline-flex items-center justify-center rounded-full bg-white px-6 py-4 sm:px-10 sm:py-5 text-base sm:text-lg font-bold text-black transition-transform hover:scale-105"
              >
                <span>Book Strategy Call</span>
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 rounded-full ring-4 ring-white/20 scale-[1.05] opacity-0 group-hover:animate-ping" />
              </Link>
            </MagneticButton>
            
            <MagneticButton>
              <Link
                href="mailto:hello@magnumkare.com"
                className="inline-flex items-center justify-center rounded-full px-6 py-4 sm:px-10 sm:py-5 text-base sm:text-lg font-bold text-white transition-colors hover:bg-white/5 border border-transparent hover:border-white/20 w-full sm:w-auto"
              >
                hello@magnumkare.com
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
