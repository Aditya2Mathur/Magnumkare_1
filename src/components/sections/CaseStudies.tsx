'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, ExternalLink, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { clientsData } from '@/data/clients';

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 md:py-32 relative bg-[#050505]">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent-violet/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent-blue/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">

        {/* Top Header */}
        <div className="text-center mb-16 max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]"
          >
            Built for your business. <br className="hidden md:block" />
            <span className="text-gradient">Designed for scale.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/60 mx-auto max-w-3xl leading-relaxed"
          >
            We partner with industry-leading healthcare and educational institutions to engineer scalable digital growth and dominate regional search rankings.
          </motion.p>
        </div>

        {/* Center: Sticky Stacking Cards */}
        <div className="w-full max-w-5xl flex flex-col pb-16 relative">
          {clientsData.map((client, index) => {
            // Calculate a top offset so the cards stack cleanly and you can see the top edge of previous cards
            const offsetTop = `calc(6rem + ${index * 1.5}rem)`;

            return (
              <div
                key={client.id}
                className="sticky w-full mb-6 md:mb-10 shadow-2xl"
                style={{ top: offsetTop }}
              >
                <Link href={`/clients/${client.slug}`} className="block w-full">
                  <div className="group w-full glass-panel rounded-[2rem] p-6 md:p-10 transition-all duration-500 hover:bg-white/10 hover:border-white/20 flex flex-col justify-between relative overflow-hidden bg-[#0a0a0a]/95 backdrop-blur-2xl border-white/10 border">

                    {/* Subtle glow behind card content */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${client.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none`} />

                    <div className="relative z-10">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                          <span className="text-sm font-bold tracking-wider text-accent-cyan uppercase">
                            {client.category}
                          </span>
                          {client.isComingSoon && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/70 border border-white/20">
                              Coming Soon
                            </span>
                          )}
                        </div>

                        <div className="flex space-x-2 bg-black/40 p-2 rounded-full border border-white/10 backdrop-blur-sm self-start md:self-auto">
                          {client.websiteUrl && <Globe className="w-5 h-5 text-white/60 hover:text-white transition-colors" />}
                          {client.instagramUrl && <ExternalLink className="w-5 h-5 text-white/60 hover:text-white transition-colors" />}
                        </div>
                      </div>

                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight tracking-tight">
                        {client.name}
                      </h3>

                      <p className="text-lg md:text-xl text-white/60 max-w-3xl mb-10 leading-relaxed">
                        {client.description}
                      </p>
                    </div>

                    <div className="relative z-10 mt-auto">
                      {/* Metrics Grid */}
                      {client.metrics && client.metrics.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-6 pt-6 border-t border-white/10">
                          {client.metrics.map((metric, i) => (
                            <div key={i}>
                              <p className="text-white font-bold text-3xl md:text-4xl mb-1">{metric.value}</p>
                              <p className="text-white/50 text-sm md:text-base font-medium">{metric.label}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Services Badges */}
                      <div className="flex flex-wrap gap-3 pt-4">
                        {client.services.map((service, i) => (
                          <span key={i} className="inline-flex items-center text-sm font-medium text-white/80 bg-white/5 border border-white/10 rounded-lg px-4 py-2">
                            <CheckCircle2 className="w-4 h-4 mr-2 text-primary" />
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* View Project Arrow floating top right (desktop only) */}
                    <div className="absolute top-12 right-12 hidden lg:flex w-20 h-20 rounded-full bg-white/5 border border-white/10 items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      <ArrowUpRight className="w-8 h-8 text-white" />
                    </div>

                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <Link
            href="#services"
            className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform"
          >
            View All Services
            <ArrowUpRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
