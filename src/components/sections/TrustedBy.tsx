'use client';

import { motion } from 'framer-motion';

const brands = [
  { name: 'Stripe', logo: 'S' },
  { name: 'Linear', logo: 'L' },
  { name: 'Vercel', logo: 'V' },
  { name: 'Supabase', logo: 'Sb' },
  { name: 'Raycast', logo: 'R' },
  { name: 'Arc', logo: 'A' },
  { name: 'Framer', logo: 'F' },
  { name: 'OpenAI', logo: 'O' },
];

export function TrustedBy() {
  return (
    <section className="py-20 border-y border-white/5 bg-[#050505] overflow-hidden relative">
      {/* Edge Gradients for smooth fade */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />

      <div className="container mx-auto px-6 mb-10">
        <h3 className="text-center text-sm font-medium text-white/40 uppercase tracking-[0.2em]">
          Trusted by innovative teams worldwide
        </h3>
      </div>

      <div className="flex w-full overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="flex flex-nowrap items-center space-x-16 px-8 min-w-max"
        >
          {/* Double the array to create seamless loop */}
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex items-center space-x-3 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl font-bold text-white/40 group-hover:text-white group-hover:border-white/30 group-hover:bg-white/10 transition-all duration-500 filter grayscale group-hover:grayscale-0">
                {brand.logo}
              </div>
              <span className="text-xl font-semibold text-white/40 group-hover:text-white transition-colors duration-500">
                {brand.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
