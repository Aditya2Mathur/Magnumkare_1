'use client';

import { motion } from 'framer-motion';
import { Bot, MessageSquare, ArrowRightLeft, Database, Sparkles } from 'lucide-react';

export function AiAutomation() {
  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden border-y border-white/5">
      {/* Background FX */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent-violet/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5"
            >
              <Sparkles className="w-4 h-4 text-accent-violet" />
              <span className="text-xs font-medium text-white/80 uppercase tracking-wider">AI Integration</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold tracking-tighter"
            >
              Intelligent workflows that run <span className="text-gradient">on autopilot.</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white/60 leading-relaxed max-w-xl"
            >
              From custom AI agents that qualify leads 24/7 to automated CRM data synchronization, we build systems that reduce overhead and accelerate growth.
            </motion.p>
            
            <motion.ul 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4 pt-4"
            >
              {[
                '24/7 Conversational AI Agents',
                'Automated Lead Qualification & Routing',
                'Dynamic Content Personalization',
                'Predictive Analytics & Bidding'
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-white/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-violet" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square md:aspect-[4/3] w-full max-w-[600px] mx-auto glass-panel rounded-[2rem] p-8 overflow-hidden"
            >
              {/* Nodes and Flow Animation */}
              <div className="absolute inset-0 flex items-center justify-center">
                
                {/* Central AI Node */}
                <motion.div 
                  animate={{ boxShadow: ['0 0 0px #8b5cf6', '0 0 40px #8b5cf6', '0 0 0px #8b5cf6'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-20 w-24 h-24 bg-black border border-accent-violet rounded-2xl flex items-center justify-center"
                >
                  <Bot className="w-10 h-10 text-accent-violet" />
                </motion.div>
                
                {/* Orbiting Elements */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] rounded-full border border-white/5 border-dashed"
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-black border border-white/10 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-accent-cyan" />
                  </div>
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-black border border-white/10 rounded-xl flex items-center justify-center">
                    <Database className="w-5 h-5 text-primary" />
                  </div>
                </motion.div>
                
                {/* Flow lines (SVG) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 600 450">
                  <path id="path1" d="M 100 225 Q 300 100 300 225" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" strokeDasharray="5,5" />
                  <path id="path2" d="M 500 225 Q 300 350 300 225" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" strokeDasharray="5,5" />
                  
                  {/* Moving dots on paths */}
                  <motion.circle r="3" fill="#06b6d4">
                    <animateMotion dur="3s" repeatCount="indefinite" path="M 100 225 Q 300 100 300 225" />
                  </motion.circle>
                  <motion.circle r="3" fill="#8b5cf6">
                    <animateMotion dur="4s" repeatCount="indefinite" path="M 500 225 Q 300 350 300 225" />
                  </motion.circle>
                </svg>

                {/* Floating labels */}
                <FloatingLabel text="Lead Captured" className="top-4 left-4 sm:top-10 sm:left-10" delay={0} />
                <FloatingLabel text="Intent Analyzed" className="bottom-12 left-4 sm:bottom-20 sm:left-10" delay={1} />
                <FloatingLabel text="CRM Synced" className="top-12 right-4 sm:top-20 sm:right-10" delay={0.5} />

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

function FloatingLabel({ text, className, delay }: { text: string, className: string, delay: number }) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
      className={`absolute z-30 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg backdrop-blur-md text-xs text-white/80 ${className}`}
    >
      {text}
    </motion.div>
  );
}
