'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, CheckCircle2, ShieldCheck } from 'lucide-react';

export function ContactForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeRegion, setActiveRegion] = useState<'shahjahanpur' | 'sitapur' | 'gurugram' | 'nagpur' | 'bangalore' | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    clinicName: '',
    contactInfo: '',
    serviceNeeded: 'Clinic Software',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', clinicName: '', contactInfo: '', serviceNeeded: 'Clinic Software' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-background overflow-hidden border-t border-white/5">
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent-blue/5 rounded-full filter blur-[150px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-accent-violet/5 rounded-full filter blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 w-full">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-20">
            <span className="text-xs font-bold text-accent-cyan uppercase tracking-[0.25em] font-sans">GET IN TOUCH</span>
            <h2 className="text-3xl sm:text-5xl font-nevera font-bold text-white mt-3 mb-6">
              Empower Your Clinic Today
            </h2>
            <p className="max-w-lg mx-auto text-white/50 text-base md:text-lg font-sans font-medium">
              Start building next-gen systems or claim authority in local healthcare rankings.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Form Column */}
            <div className="glass-panel border border-white/5 p-8 md:p-10 rounded-3xl relative">
              <div className="absolute top-4 right-6 flex items-center space-x-1.5 bg-white/5 rounded-full px-3 py-1 text-[10px] text-white/40 border border-white/5">
                <ShieldCheck className="w-3.5 h-3.5 text-accent-cyan" />
                <span>100% HIPAA-compliant encryption</span>
              </div>

              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 mt-4"
                  >
                    <div>
                      <label className="block text-xs font-bold text-white/50 uppercase tracking-[0.15em] mb-2 font-sans">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white/[0.02] border border-white/10 focus:border-accent-cyan rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none transition-colors font-sans text-sm"
                        placeholder="Dr. Vivek Mishra"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white/50 uppercase tracking-[0.15em] mb-2 font-sans">
                        Clinic / Hospital Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.clinicName}
                        onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
                        className="w-full bg-white/[0.02] border border-white/10 focus:border-accent-cyan rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none transition-colors font-sans text-sm"
                        placeholder="MagnumCare Eye Center"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white/50 uppercase tracking-[0.15em] mb-2 font-sans">
                        Phone / Email Address
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.contactInfo}
                        onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                        className="w-full bg-white/[0.02] border border-white/10 focus:border-accent-cyan rounded-xl px-4 py-3.5 text-white placeholder-white/20 focus:outline-none transition-colors font-sans text-sm"
                        placeholder="+91 87076 65217 or doctor@clinic.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white/50 uppercase tracking-[0.15em] mb-2 font-sans">
                        Service Needed
                      </label>
                      <select
                        value={formData.serviceNeeded}
                        onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                        className="w-full bg-black/60 border border-white/10 focus:border-accent-cyan rounded-xl px-4 py-3.5 text-white focus:outline-none transition-colors font-sans text-sm"
                      >
                        <option value="Clinic Software">Clinic Software (EMR & Prescription builder)</option>
                        <option value="Pharmacy Software">Pharmacy Software (Instant Billing)</option>
                        <option value="Custom Hospital ERP">Custom Hospital & Enterprise ERP</option>
                        <option value="Digital Marketing">Growth Marketing & Medical SEO</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full text-center rounded-xl bg-white text-black hover:bg-accent-cyan hover:text-black font-bold py-4 text-sm tracking-wide transition-colors duration-300 font-sans cursor-pointer"
                    >
                      Schedule Consultation Request ⟶
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-20 text-center flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent-cyan/10 border border-accent-cyan/35 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-8 h-8 text-accent-cyan animate-pulse" />
                    </div>
                    <h3 className="text-2xl font-bold text-white font-nevera mb-2">Request Received</h3>
                    <p className="text-white/60 text-sm font-sans max-w-sm">
                      Our medical systems team will contact you within 2 hours to set up your preview workspace.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Local Map Outline and Contacts Column */}
            <div className="flex flex-col space-y-12">
              
              {/* Map Outline Card */}
              <div className="glass-panel border border-white/5 p-6 rounded-3xl flex flex-col items-center justify-center min-h-[300px] relative">
                <span className="absolute top-4 left-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] font-sans">Active Operational Footprint</span>
                
                {/* Stunning Minimalist Map Highlight SVG */}
                <svg viewBox="0 0 400 240" className="w-full max-w-[340px] opacity-90 h-auto">
                  {/* Background outlines grid */}
                  <g opacity="0.08" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="3,3">
                    <line x1="0" y1="40" x2="400" y2="40" />
                    <line x1="0" y1="80" x2="400" y2="80" />
                    <line x1="0" y1="120" x2="400" y2="120" />
                    <line x1="0" y1="160" x2="400" y2="160" />
                    <line x1="0" y1="200" x2="400" y2="200" />
                    <line x1="80" y1="0" x2="80" y2="240" />
                    <line x1="160" y1="0" x2="160" y2="240" />
                    <line x1="240" y1="0" x2="240" y2="240" />
                    <line x1="320" y1="0" x2="320" y2="240" />
                  </g>

                  {/* Realistic Minimalist India Map Path */}
                  <path
                    d="M 160,20 L 175,25 L 180,45 L 170,55 L 175,65 L 165,75 L 190,75 L 205,80 L 220,70 L 235,80 L 245,85 L 260,80 L 275,90 L 270,105 L 255,105 L 240,115 L 230,105 L 220,115 L 205,115 L 200,125 L 205,135 L 195,145 L 200,160 L 185,175 L 170,195 L 155,215 L 150,230 L 145,215 L 140,195 L 130,175 L 120,155 L 110,135 L 85,135 L 75,125 L 60,120 L 65,105 L 75,95 L 85,95 L 100,75 L 120,70 L 135,55 L 140,40 Z"
                    fill="rgba(6, 182, 214, 0.01)"
                    stroke="rgba(255, 255, 255, 0.06)"
                    strokeWidth="1.5"
                  />

                  {/* Target Site 1: Shahjahanpur */}
                  <g 
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveRegion('shahjahanpur')}
                    onMouseLeave={() => setActiveRegion(null)}
                  >
                    {/* Glowing radar pulses */}
                    <circle cx="160" cy="85" r="14" className="animate-ping fill-accent-cyan/15 opacity-60" />
                    <circle cx="160" cy="85" r="7" className="fill-accent-cyan/30" />
                    <circle cx="160" cy="85" r="3.5" className="fill-accent-cyan" />
                    <text x="160" y="70" textAnchor="middle" className="text-[10px] font-bold fill-white/80 font-sans tracking-wide">
                      Shahjahanpur
                    </text>
                  </g>

                  {/* Target Site 2: Sitapur */}
                  <g 
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveRegion('sitapur')}
                    onMouseLeave={() => setActiveRegion(null)}
                  >
                    {/* Glowing radar pulses */}
                    <circle cx="170" cy="95" r="14" className="animate-ping fill-accent-violet/15 opacity-60" />
                    <circle cx="170" cy="95" r="7" className="fill-accent-violet/30" />
                    <circle cx="170" cy="95" r="3.5" className="fill-accent-violet" />
                    <text x="180" y="108" textAnchor="middle" className="text-[10px] font-bold fill-white/80 font-sans tracking-wide">
                      Sitapur
                    </text>
                  </g>

                  {/* Target Site 3: Gurugram */}
                  <g 
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveRegion('gurugram')}
                    onMouseLeave={() => setActiveRegion(null)}
                  >
                    {/* Glowing radar pulses */}
                    <circle cx="130" cy="80" r="14" className="animate-ping fill-accent-blue/15 opacity-60" />
                    <circle cx="130" cy="80" r="7" className="fill-accent-blue/30" />
                    <circle cx="130" cy="80" r="3.5" className="fill-accent-blue" />
                    <text x="130" y="65" textAnchor="middle" className="text-[10px] font-bold fill-white/80 font-sans tracking-wide">
                      Gurugram
                    </text>
                  </g>

                  {/* Target Site 4: Nagpur */}
                  <g 
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveRegion('nagpur')}
                    onMouseLeave={() => setActiveRegion(null)}
                  >
                    {/* Glowing radar pulses */}
                    <circle cx="150" cy="135" r="14" className="animate-ping fill-accent-violet/15 opacity-60" />
                    <circle cx="150" cy="135" r="7" className="fill-accent-violet/30" />
                    <circle cx="150" cy="135" r="3.5" className="fill-accent-violet" />
                    <text x="150" y="155" textAnchor="middle" className="text-[10px] font-bold fill-white/80 font-sans tracking-wide">
                      Nagpur
                    </text>
                  </g>

                  {/* Target Site 5: Bangalore */}
                  <g 
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveRegion('bangalore')}
                    onMouseLeave={() => setActiveRegion(null)}
                  >
                    {/* Glowing radar pulses */}
                    <circle cx="135" cy="190" r="14" className="animate-ping fill-accent-cyan/15 opacity-60" />
                    <circle cx="135" cy="190" r="7" className="fill-accent-cyan/30" />
                    <circle cx="135" cy="190" r="3.5" className="fill-accent-cyan" />
                    <text x="135" y="208" textAnchor="middle" className="text-[10px] font-bold fill-white/80 font-sans tracking-wide">
                      Bangalore
                    </text>
                  </g>

                  {/* Geographic network link indicators */}
                  <line x1="160" y1="85" x2="130" y2="80" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1="160" y1="85" x2="170" y2="95" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" strokeDasharray="4,4" />
                  <line x1="160" y1="85" x2="150" y2="135" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1="150" y1="135" x2="135" y2="190" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" strokeDasharray="3,3" />
                </svg>

                {/* Region Description HUD box */}
                <div className="w-full mt-4 h-12 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {activeRegion === 'shahjahanpur' && (
                      <motion.div
                        key="shahjahanpur"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-center"
                      >
                        <span className="text-xs font-bold text-accent-cyan font-sans uppercase">Shahjahanpur Head Office</span>
                        <p className="text-[11px] text-white/50 font-sans mt-0.5">Sector 1, Avas Vikas — Serving 35+ Local Hospitals & Labs</p>
                      </motion.div>
                    )}
                    {activeRegion === 'sitapur' && (
                      <motion.div
                        key="sitapur"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-center"
                      >
                        <span className="text-xs font-bold text-accent-violet font-sans uppercase">Sitapur Regional Hub</span>
                        <p className="text-[11px] text-white/50 font-sans mt-0.5">Custom Software Deployment & Medical Marketing Support</p>
                      </motion.div>
                    )}
                    {activeRegion === 'gurugram' && (
                      <motion.div
                        key="gurugram"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-center"
                      >
                        <span className="text-xs font-bold text-accent-blue font-sans uppercase">Gurugram Center</span>
                        <p className="text-[11px] text-white/50 font-sans mt-0.5">DLF CyberCity — Enterprise Sales & Telemedicine Deployments</p>
                      </motion.div>
                    )}
                    {activeRegion === 'nagpur' && (
                      <motion.div
                        key="nagpur"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-center"
                      >
                        <span className="text-xs font-bold text-accent-violet font-sans uppercase">Nagpur Operations</span>
                        <p className="text-[11px] text-white/50 font-sans mt-0.5">Ramdaspeth — Regional Clinical Software Integration & Support</p>
                      </motion.div>
                    )}
                    {activeRegion === 'bangalore' && (
                      <motion.div
                        key="bangalore"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-center"
                      >
                        <span className="text-xs font-bold text-accent-cyan font-sans uppercase">Bangalore R&D Lab</span>
                        <p className="text-[11px] text-white/50 font-sans mt-0.5">Electronics City — High-Performance Core EMR Engineering & Cloud Servers</p>
                      </motion.div>
                    )}
                    {!activeRegion && (
                      <motion.div
                        key="default"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center text-xs text-white/40 font-sans italic"
                      >
                        Hover over any operational hub to view office scope.
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Direct Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white/[0.01] border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-white/40 uppercase tracking-wider font-sans">PHONE HELPLINE</span>
                    <a href="tel:+918707665217" className="text-sm font-bold text-white hover:text-accent-cyan font-sans transition-colors">+91 87076 65217</a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white/[0.01] border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-accent-violet/10 flex items-center justify-center text-accent-violet">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-white/40 uppercase tracking-wider font-sans">DIRECT EMAIL</span>
                    <a href="mailto:vivek@magnumkare.com" className="text-sm font-bold text-white hover:text-accent-violet font-sans transition-colors">vivek@magnumkare.com</a>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
