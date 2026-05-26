'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero3D } from '@/components/sections/Hero3D';
import { ContactForm } from '@/components/sections/ContactForm';
import { Faq } from '@/components/sections/Faq';
import { 
  Check, ArrowRight, Activity, Calendar, ShieldCheck, 
  Search, Pill, DollarSign, BarChart3, Users, Network,
  Lock, Laptop, MessageSquareText
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<'software' | 'marketing' | null>(null);
  const [softwareTier, setSoftwareTier] = useState<'basic' | 'pro'>('pro');

  const faqs = [
    {
      question: "Are MagnumKare clinical software products HIPAA compliant?",
      answer: "Yes. All database schemas, data transfers, and cloud storage systems comply strictly with HIPAA security rules, featuring end-to-end data encryption and strict role-based access privileges."
    },
    {
      question: "What regions do you actively serve for on-site deployment?",
      answer: "While our software operates globally, we specialize in high-touch, customized local installations and operational training across Shahjahanpur and Sitapur (UP, India)."
    },
    {
      question: "What is Generative Engine Optimization (GEO) in medical marketing?",
      answer: "GEO is our modern approach to SEO. We optimize your clinical brand, case summaries, and medical pages so that Generative AI models (like Gemini and ChatGPT) prominently cite your clinic for local queries."
    },
    {
      question: "How long does it take to train clinical staff on the Pharmacy system?",
      answer: "Our Pharmacy Management system is designed with a zero-learning curve. Standard counter staff are ready to issue invoices and track stocks within 10 minutes of initial setup."
    }
  ];

  return (
    <main className="min-h-screen bg-background relative selection:bg-accent-violet/30 overflow-x-hidden">
      <Navbar />

      {/* 3D Entry Point */}
      <Hero3D activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      {/* Division 1: Tech/Software Products */}
      <section 
        id="software" 
        className={`relative py-28 transition-all duration-700 ${
          activeCategory === 'marketing' ? 'opacity-20 pointer-events-none scale-95 blur-sm h-0 overflow-hidden py-0' : 'opacity-100'
        }`}
      >
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-accent-cyan uppercase tracking-[0.25em] font-sans">CLINICAL SUITE</span>
            <h2 className="text-3xl sm:text-5xl font-nevera font-bold text-white mt-3 mb-6">
              Clinical & Pharmacy Software
            </h2>
            <p className="max-w-xl mx-auto text-white/50 text-base md:text-lg font-sans font-medium">
              Enterprise-grade digital systems engineered strictly to eliminate paper overhead, speed up checkouts, and boost patient satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-20">
            
            {/* Clinic Management System - High Fidelity Toggle Card (3:4 ratio styled) */}
            <div className="glass-panel border border-white/5 p-8 sm:p-10 rounded-3xl flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-cyan/5 rounded-full filter blur-[40px] pointer-events-none" />
              
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan">
                      <Activity className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-nevera font-bold text-white">Clinic EMR</h3>
                  </div>
                  
                  {/* Slider Toggle */}
                  <div className="flex bg-white/5 border border-white/10 rounded-full p-1 relative z-10">
                    <button
                      onClick={() => setSoftwareTier('basic')}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold font-sans transition-all cursor-pointer ${
                        softwareTier === 'basic' ? 'bg-accent-cyan text-black' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Basic
                    </button>
                    <button
                      onClick={() => setSoftwareTier('pro')}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold font-sans transition-all cursor-pointer ${
                        softwareTier === 'pro' ? 'bg-accent-cyan text-black' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Pro
                    </button>
                  </div>
                </div>

                {/* Pricing / Features Content Shift */}
                <div className="min-h-[220px]">
                  <AnimatePresence mode="wait">
                    {softwareTier === 'basic' ? (
                      <motion.div
                        key="basic"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                      >
                        <h4 className="text-white font-bold text-lg font-sans">Essential EMR & Patient Intake</h4>
                        <p className="text-white/50 text-sm font-sans leading-relaxed">
                          Best suited for single-practitioner setups looking to completely digitize medical workflows without complex operational requirements.
                        </p>
                        <ul className="space-y-3 pt-2">
                          {[
                            'Secure Patient Profile Database (HIPAA Locked)',
                            'Quick Digital Billing & OPD Cash Invoicing',
                            'Standard Prescription Templates',
                            'Local Database Backup & Restore Logs'
                          ].map((item, index) => (
                            <li key={index} className="flex items-center space-x-3 text-sm text-white/80 font-sans">
                              <Check className="w-4 h-4 text-accent-cyan flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="pro"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center space-x-2">
                          <h4 className="text-white font-bold text-lg font-sans">AI-Powered Telemedicine Suite</h4>
                          <span className="bg-accent-cyan/15 border border-accent-cyan/30 text-accent-cyan px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider font-sans">RECOMMENDED</span>
                        </div>
                        <p className="text-white/50 text-sm font-sans leading-relaxed">
                          Engineered for multi-specialty clinics and expanding regional hospitals seeking maximum automation and telemedicine capabilities.
                        </p>
                        <ul className="space-y-3 pt-2">
                          {[
                            'AI-Assisted Smart Prescription Generator (Symptom-to-Drug)',
                            'Telemedicine Live HD Consultation Portal',
                            'Multi-Branch Live Syncing & Database Replication',
                            'Auto-SMS Patient Appointment Queue Alerts',
                            'Pharmacy & Lab Inventory Direct Link API'
                          ].map((item, index) => (
                            <li key={index} className="flex items-center space-x-3 text-sm text-white/80 font-sans">
                              <Check className="w-4 h-4 text-accent-cyan flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center rounded-xl bg-white text-black hover:bg-accent-cyan font-sans hover:text-black font-bold px-6 py-3.5 text-sm transition-all duration-300 w-full"
                >
                  <span>Request Custom EMR Demo</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Pharmacy Management System - Value Prop & 16:9 Mockup */}
            <div className="glass-panel border border-white/5 p-8 sm:p-10 rounded-3xl flex flex-col justify-between relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent-blue/5 rounded-full filter blur-[40px] pointer-events-none" />
              
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                    <Pill className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-nevera font-bold text-white">Pharmacy OS</h3>
                </div>

                <div className="space-y-4 mb-8">
                  <h4 className="text-white font-bold text-lg font-sans">Zero-Training Inventory OS</h4>
                  <p className="text-white/50 text-sm font-sans leading-relaxed">
                    Designed strictly for lightning-fast pharmacy counters. Handles billing, stock tracking, and generic medicine mapping with zero latency.
                  </p>
                </div>

                {/* HTML Dashboard Mockup (strictly 16:9 ratio) */}
                <div className="w-full aspect-video rounded-2xl bg-black/60 border border-white/10 p-4 font-mono text-[9px] sm:text-[10px] text-white/60 relative overflow-hidden shadow-2xl">
                  {/* Dashboard header bar */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      <span className="text-[8px] text-white/40 ml-2">MAGNUM_PHARMA_v1.0.4</span>
                    </div>
                    <span className="text-accent-cyan font-bold bg-accent-cyan/10 px-2 py-0.5 rounded">COUNTER_01_ACTIVE</span>
                  </div>

                  {/* Mock stats grid */}
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-white/5 border border-white/5 rounded p-1.5">
                      <span className="block text-[8px] text-white/30">DAILY BILLS</span>
                      <span className="block font-bold text-white text-xs mt-0.5">142 Invoices</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded p-1.5">
                      <span className="block text-[8px] text-white/30">LOW STOCKS</span>
                      <span className="block font-bold text-red-400 text-xs mt-0.5">3 Critical</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded p-1.5">
                      <span className="block text-[8px] text-white/30">REVENUE</span>
                      <span className="block font-bold text-accent-blue text-xs mt-0.5">₹42,850</span>
                    </div>
                  </div>

                  {/* Stock table mockup */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-bold text-white/80 border-b border-white/5 pb-1">
                      <span>MEDICINE NAME</span>
                      <span>STOCK</span>
                      <span>ACTION</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Paracetamol 650mg</span>
                      <span>4,200 tabs</span>
                      <span className="text-green-400">✓ In Stock</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Amoxicillin 500mg</span>
                      <span className="text-red-400 font-bold">12 caps</span>
                      <span className="text-red-400 font-bold bg-red-400/10 px-1 rounded">⚠ RESTOCK</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Atorvastatin 10mg</span>
                      <span>850 tabs</span>
                      <span className="text-green-400">✓ In Stock</span>
                    </div>
                  </div>

                  {/* Input billing preview overlay bottom */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between bg-accent-cyan/10 border border-accent-cyan/20 p-1.5 rounded">
                    <span className="text-[8px] font-bold text-accent-cyan font-sans uppercase">Quick Billing Prompt (Ctrl + Space)</span>
                    <span className="text-[8px] text-white/80">Search: "Amox..."</span>
                  </div>
                </div>

              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:border-accent-cyan/40 hover:bg-white/10 font-sans text-white font-bold px-6 py-3.5 text-sm transition-all duration-300 w-full"
                >
                  <span>Explore Pharmacy OS Capabilities</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

          </div>

          {/* Custom ERP Enterprise Solutions CTA */}
          <div className="glass-panel border border-white/5 p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/5 to-transparent pointer-events-none" />
            <div className="space-y-3 relative z-10 max-w-lg">
              <span className="bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/35 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-sans">
                Enterprise Segment
              </span>
              <h3 className="text-xl sm:text-2xl font-nevera font-bold text-white">Custom Hospital ERP Systems</h3>
              <p className="text-white/50 text-sm font-sans">
                Bespeak multi-specialty hospital management suites with telemetry interfaces, secure EHR architectures, and unified staff payroll pipelines.
              </p>
            </div>
            <a
              href="#contact"
              className="bg-white text-black hover:bg-accent-cyan hover:text-black font-bold px-8 py-3.5 rounded-xl text-sm font-sans transition-colors cursor-pointer relative z-10 flex-shrink-0"
            >
              Consult ERP Systems ⟶
            </a>
          </div>

        </div>
      </section>

      {/* Division 2: Growth & SEO Marketing */}
      <section 
        id="marketing" 
        className={`relative py-28 transition-all duration-700 ${
          activeCategory === 'software' ? 'opacity-20 pointer-events-none scale-95 blur-sm h-0 overflow-hidden py-0' : 'opacity-100'
        }`}
      >
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="text-center mb-20">
            <span className="text-xs font-bold text-accent-violet uppercase tracking-[0.25em] font-sans">GROWTH ENGINE</span>
            <h2 className="text-3xl sm:text-5xl font-nevera font-bold text-white mt-3 mb-6">
              Healthcare Digital Marketing
            </h2>
            <p className="max-w-xl mx-auto text-white/50 text-base md:text-lg font-sans font-medium">
              We connect your clinic with patients actively searching for specialist care. No broad marketing waste. Highly targeted, compliance-safe growth funnels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Column 1: Patient Acquisition */}
            <div className="glass-panel border border-white/5 p-8 rounded-3xl flex flex-col justify-between h-96 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-violet/5 rounded-full filter blur-[30px]" />
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-accent-violet/10 flex items-center justify-center text-accent-violet">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-nevera font-bold text-white group-hover:text-accent-violet transition-colors">Patient Acquisition</h3>
                <p className="text-white/50 text-sm font-sans leading-relaxed">
                  We build highly customized search and social advertising funnel campaigns targeting localized patient search parameters. Zero regulatory jargon.
                </p>
              </div>
              <ul className="space-y-2 pt-2 text-xs text-white/60 font-sans border-t border-white/5">
                <li className="flex items-center space-x-2">
                  <Check className="w-3.5 h-3.5 text-accent-violet flex-shrink-0" />
                  <span>Google Ads (Search & Maps)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-3.5 h-3.5 text-accent-violet flex-shrink-0" />
                  <span>Interactive landing click designs</span>
                </li>
              </ul>
            </div>

            {/* Column 2: Medical SEO & GEO */}
            <div className="glass-panel border border-white/5 p-8 rounded-3xl flex flex-col justify-between h-96 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-blue/5 rounded-full filter blur-[30px]" />
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-nevera font-bold text-white group-hover:text-accent-blue transition-colors">Medical SEO (GEO)</h3>
                <p className="text-white/50 text-sm font-sans leading-relaxed">
                  We optimize your clinical portal so your practice appears as the absolute citation source for patient queries on Google and Generative AI systems.
                </p>
              </div>
              <ul className="space-y-2 pt-2 text-xs text-white/60 font-sans border-t border-white/5">
                <li className="flex items-center space-x-2">
                  <Check className="w-3.5 h-3.5 text-accent-blue flex-shrink-0" />
                  <span>Generative Search Optimizations</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-3.5 h-3.5 text-accent-blue flex-shrink-0" />
                  <span>Local GMB & Local Map domination</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Social Media & Brand */}
            <div className="glass-panel border border-white/5 p-8 rounded-3xl flex flex-col justify-between h-96 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-cyan/5 rounded-full filter blur-[30px]" />
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan">
                  <Network className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-nevera font-bold text-white group-hover:text-accent-cyan transition-colors">Social Branding</h3>
                <p className="text-white/50 text-sm font-sans leading-relaxed">
                  High-end, clean brand guidelines, premium motion-first graphics, and localized clinician authority campaigns that project maximum trust.
                </p>
              </div>
              <ul className="space-y-2 pt-2 text-xs text-white/60 font-sans border-t border-white/5">
                <li className="flex items-center space-x-2">
                  <Check className="w-3.5 h-3.5 text-accent-cyan flex-shrink-0" />
                  <span>Compliance-secure creative guidelines</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-3.5 h-3.5 text-accent-cyan flex-shrink-0" />
                  <span>High-authority content kits</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Trust & HIPAA Badges */}
      <section className="py-12 bg-black/40 border-y border-white/5">
        <div className="container mx-auto px-6 max-w-5xl flex flex-wrap justify-center items-center gap-10 md:gap-16">
          <div className="flex items-center space-x-3 text-white/40">
            <Lock className="w-5 h-5 text-accent-cyan" />
            <span className="text-xs font-bold uppercase tracking-wider font-sans">100% HIPAA Standard Cryptography</span>
          </div>
          <div className="flex items-center space-x-3 text-white/40">
            <ShieldCheck className="w-5 h-5 text-accent-violet" />
            <span className="text-xs font-bold uppercase tracking-wider font-sans">EHR Certified Databases</span>
          </div>
          <div className="flex items-center space-x-3 text-white/40">
            <Laptop className="w-5 h-5 text-accent-blue" />
            <span className="text-xs font-bold uppercase tracking-wider font-sans">Zero-Training Counter UI</span>
          </div>
        </div>
      </section>

      {/* Healthcare FAQs */}
      <Faq faqs={faqs} />

      {/* Contact Form */}
      <ContactForm />

      <Footer />
    </main>
  );
}
