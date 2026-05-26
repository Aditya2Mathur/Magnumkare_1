'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { servicesData } from '@/data/services';

export function Services() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="services" className="py-32 relative bg-[#050505]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-blue/5 rounded-full filter blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            Capabilities designed for <br />
            <span className="text-gradient">exponential scale.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/60"
          >
            We combine premium design, advanced technology, and data-driven marketing to deliver unmatched ROI for modern businesses.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredId === service.id;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`relative overflow-hidden glass-panel rounded-2xl transition-all duration-500 group ${
                  isHovered ? 'bg-white/10 border-white/20 scale-[1.02] z-20' : 'bg-white/5 border-white/5 z-10'
                } ${index === 0 || index === 7 ? 'md:col-span-2' : ''}`}
              >
                <Link href={`/services/${service.slug}`} className="block h-full">
                  <div className="p-8 h-full flex flex-col justify-between min-h-[280px]">
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 relative overflow-hidden group">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={isHovered ? 'hover' : 'idle'}
                          initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Icon className={`w-6 h-6 ${isHovered ? 'text-accent-cyan' : 'text-white/70'}`} />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                      {service.title}
                    </h3>
                  </div>
                  
                  <div className="overflow-hidden">
                    <motion.p 
                      animate={{ 
                        opacity: isHovered ? 1 : 0.6,
                        y: isHovered ? 0 : 0
                      }}
                      className="text-white/60 text-sm leading-relaxed"
                    >
                      {service.desc}
                    </motion.p>
                  </div>
                  </div>
                </Link>

                {/* Hover Glow Effect */}
                <motion.div 
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/10 to-transparent pointer-events-none"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
