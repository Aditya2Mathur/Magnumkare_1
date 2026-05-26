'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Understand Your Goals',
    desc: 'We begin by understanding your business needs and defining clear objectives.',
  },
  {
    num: '02',
    title: 'Plan the Strategy',
    desc: 'A customized plan or strategy is created to align with your goals and audience.',
  },
  {
    num: '03',
    title: 'Execute with Expertise',
    desc: 'Implementing solutions with precision, creativity, and technical excellence.',
  },
  {
    num: '04',
    title: 'Deliver & Support',
    desc: 'We ensure timely delivery and provide ongoing support for long-term success.',
  }
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="py-32 bg-[#050505] relative overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            How we <span className="text-gradient">operate.</span>
          </motion.h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            A systematic, data-first approach to transforming businesses into digital leaders.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Sticky Progress Line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-1 bg-white/5 rounded-full md:-translate-x-1/2">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-accent-cyan via-accent-blue to-accent-violet rounded-full"
              style={{ height: pathHeight }}
            />
          </div>

          <div className="space-y-12 md:space-y-16">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center md:justify-between w-full">
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-[20px] md:left-1/2 w-4 h-4 rounded-full bg-[#050505] border-2 border-white/20 md:-translate-x-1/2 z-10 flex items-center justify-center">
                    <motion.div 
                      className="w-2 h-2 rounded-full bg-accent-cyan"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-150px" }}
                      transition={{ delay: 0.2 }}
                    />
                  </div>

                  {/* Content Left (Empty for odd on desktop) */}
                  <div className={`w-full md:w-5/12 pl-16 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:order-2 md:pl-16 md:text-left'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className="glass-panel p-8 rounded-3xl group hover:border-white/20 transition-colors"
                    >
                      <div className={`text-6xl font-black text-white/5 mb-4 ${isEven ? 'md:ml-auto' : ''}`}>
                        {step.num}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent-cyan transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-white/60 leading-relaxed">
                        {step.desc}
                      </p>
                    </motion.div>
                  </div>

                  {/* Empty space for the other side on desktop */}
                  <div className={`hidden md:block w-5/12 ${isEven ? 'md:order-2' : ''}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
