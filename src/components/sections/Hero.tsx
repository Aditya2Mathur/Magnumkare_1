'use client';

import { motion } from 'framer-motion';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { FloatingCard } from '@/components/ui/FloatingCard';
import { ArrowRight, BarChart3, TrendingUp, Users, Zap, Bot } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative min-h-[120vh] flex flex-col items-center pt-40 pb-20 overflow-hidden">
      {/* Immersive 3D Gradient Background (ACKO Style Depth) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/20 rounded-[100%] mix-blend-screen filter blur-[150px] animate-pulse-slow" />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-accent-violet/15 rounded-full mix-blend-screen filter blur-[150px] animate-float" />
        <div className="absolute bottom-1/4 left-0 w-[700px] h-[700px] bg-accent-cyan/15 rounded-full mix-blend-screen filter blur-[180px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

        {/* Animated Grid Floor */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]"
          style={{ maskImage: 'radial-gradient(ellipse 80% 50% at 50% 100%, #000 40%, transparent 100%)' }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 w-full flex flex-col items-center">

        {/* Centered Typography Structure (ACKO Style) */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-8 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-accent-violet animate-pulse" />
              <span className="text-xs font-bold text-accent-cyan uppercase tracking-[0.2em]">Top Digital Agency In India</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-nevera font-bold tracking-tighter leading-[1.05] mb-8"
          >
            Transform your <br className="hidden md:block" />
            <span className="text-gradient">Digital Presence.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm md:text-lg text-white/60 mb-12 font-medium px-4"
          >
            <span>Social Media Management</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 hidden sm:inline-block" />
            <span>Web Development</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 hidden sm:inline-block" />
            <span>SEO & UI/UX</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 hidden sm:inline-block" />
            <span>Digital Marketing</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 z-20 relative"
          >
            <MagneticButton>
              <Link
                href="#contact"
                className="group relative inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-base font-bold text-black transition-transform hover:scale-105"
              >
                <span>Build custom strategy</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 rounded-full ring-2 ring-white/20 scale-[1.05] opacity-0 group-hover:animate-ping" />
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Floating Isometric Dashboards (Surrounding the bottom and sides) */}
        <div className="relative w-full h-[250px] sm:h-[400px] md:h-[500px] lg:h-[600px] mt-10 pointer-events-none">

          {/* Main Central Visual - Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 -translate-x-1/2 top-10 w-full max-w-4xl aspect-video glass-panel rounded-t-2xl md:rounded-t-3xl border-b-0 p-1 md:p-2 overflow-hidden z-0"
            style={{
              boxShadow: '0 -20px 60px rgba(6, 182, 212, 0.15)'
            }}
          >
            <div className="relative w-full h-full rounded-t-xl md:rounded-t-2xl overflow-hidden">
              {/* Place your generated image in the public folder and name it 'hero-image.png' */}
              <img 
                src="/hero-image.png" 
                alt="MagnumKare Digital Workspace" 
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10" />
              <div className="absolute inset-0 bg-accent-cyan/10 mix-blend-overlay z-10" />
            </div>
          </motion.div>

          {/* Left Floating Card - SEO/Traffic */}
          <FloatingCard className="hidden lg:block top-10 left-[5%] xl:left-[10%] w-64 z-20" delay={0.2} duration={5}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-accent-blue/20 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-accent-blue" />
                </div>
                <span className="font-medium text-white/90">Organic Traffic</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-2">2.4M<span className="text-sm text-accent-cyan ml-2">+210%</span></div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} transition={{ duration: 1.5, delay: 1 }} className="h-full bg-accent-blue" />
            </div>
          </FloatingCard>

          {/* Right Floating Card - ROI */}
          <FloatingCard className="hidden lg:block top-24 right-[5%] xl:right-[10%] w-72 z-20" delay={0.8} duration={6} yOffset={25}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-accent-violet/20 rounded-lg">
                <TrendingUp className="w-5 h-5 text-accent-violet" />
              </div>
              <span className="font-medium text-white/90">Portfolio ROI</span>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Q1 Growth', value: '+142%', color: 'bg-accent-violet', progress: 75 },
                { label: 'CPA Reduction', value: '-45%', color: 'bg-accent-cyan', progress: 90 },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/60">{item.label}</span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.progress}%` }}
                      transition={{ duration: 1.5, delay: 1 + i * 0.2 }}
                      className={`h-full ${item.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </FloatingCard>

          {/* Bottom Left Floating Card - AI Agent */}
          <FloatingCard className="hidden lg:block bottom-20 left-[15%] xl:left-[20%] w-60 z-20" delay={1.5} duration={4} yOffset={15}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="p-2 bg-primary/20 rounded-lg relative z-10">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <div className="absolute inset-0 bg-primary/40 rounded-lg animate-ping" />
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-white/90 text-sm">Agent Active</span>
                <span className="text-xs text-white/40">Processing leads</span>
              </div>
            </div>
          </FloatingCard>

        </div>
      </div>
    </section>
  );
}
