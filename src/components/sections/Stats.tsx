'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center p-8 glass-panel rounded-3xl">
      <div className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent">
        {count}{suffix}
      </div>
      <div className="text-white/60 text-lg uppercase tracking-widest font-medium">
        {label}
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="py-32 bg-[#050505] relative border-y border-white/5">
      {/* Abstract Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50 mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatedCounter value={10} label="Projects Completed" suffix="+" />
          <AnimatedCounter value={8} label="Skilled Professionals" suffix="+" />
          <AnimatedCounter value={2} label="Workplace Offices" suffix="" />
          <AnimatedCounter value={20} label="Happy Clients" suffix="+" />
        </div>
      </div>
    </section>
  );
}
