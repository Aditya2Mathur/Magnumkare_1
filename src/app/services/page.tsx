import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ContactForm } from '@/components/sections/ContactForm';
import { CheckCircle2, ShieldAlert, Cpu, HeartPulse, Sparkles, TrendingUp, Search, Award } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Healthcare Digital & EMR Software Services | MagnumKare',
  description: 'Meticulously engineered EHR software, simplified pharmacy management systems, and intent-driven clinical SEO patient acquisition pipelines designed for modern doctors.',
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  const softwareFeatures = [
    'Fully custom AI-assisted prescription builders with localized medicine search',
    'Integrated pharmacy billing engine with zero-training operational learning curves',
    'Automated SMS notifications for patient appointment queues and pill cycles',
    'Role-based database control allowing staff restricted access to records',
    'Telemetry integrations supporting basic medical device telemetry inputs',
    'Real-time inventory stock dashboards showcasing low-count alerts'
  ];

  const marketingFeatures = [
    'Generative Engine Optimization (GEO) ensuring AI systems like Gemini cite your clinic',
    'Hyper-targeted patient acquisition funnels driving active consultations',
    'HIPAA-secure Google Search campaigns targeting local patient demographics',
    'Medical content marketing architectures mapping standard symptoms to listings',
    'Social media presence kits maintaining clinical dignity and trust',
    'Real-time patient acquisition ROI dashboarding with advanced analytics'
  ];

  const complianceStandards = [
    { title: 'HIPAA Shielding', desc: 'All database structures are protected via end-to-end data encryption with zero data leakages.', icon: ShieldAlert },
    { title: 'Local UP Sovereignty', desc: 'Data hosting located in ultra-secure tier-IV servers ensuring high local compliance and uptime.', icon: Cpu },
    { title: 'FHIR Interoperability', desc: 'Secure data exchanges conforming strictly to international medical standards.', icon: Award },
    { title: 'Zero Jargon UX', desc: 'Simplified interfaces designed for busy doctors, reducing burnout and operational mistakes.', icon: HeartPulse }
  ];

  return (
    <main className="min-h-screen bg-background relative selection:bg-accent-violet/30 overflow-hidden">
      <Navbar />

      {/* Background depth glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-cyan/5 rounded-full mix-blend-screen filter blur-[150px]" />
        <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-accent-violet/5 rounded-full mix-blend-screen filter blur-[130px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 pt-40 pb-20 container mx-auto px-6 max-w-6xl">
        
        {/* Header Block */}
        <div className="text-center mb-24">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-8 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-accent-cyan animate-pulse" />
            <span className="text-xs font-bold text-accent-cyan uppercase tracking-[0.2em] font-sans">Full Service Grid</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-nevera font-bold leading-tight mb-8 text-white max-w-4xl mx-auto">
            Premium Healthcare <br />
            <span className="text-gradient">Digital Services</span>
          </h1>
          <p className="max-w-2xl mx-auto text-white/50 text-base md:text-lg font-sans font-medium">
            Discover our high-end clinical software systems and specialized medical patient acquisition solutions engineered exclusively for healthcare providers.
          </p>
        </div>

        {/* Division 1: Tech Products */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-32 border-b border-white/5 pb-24">
          <div className="lg:col-span-7 space-y-6">
            <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-accent-cyan">
              <HeartPulse className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-nevera font-bold text-white">
              Clinical Software Products
            </h2>
            <p className="text-white/60 text-base leading-relaxed font-sans max-w-xl">
              We design medical tools that simplify operations. From high-fidelity EMR systems that doctors can learn in under 10 minutes, to pharmacy workflows that auto-generate bills and sync cloud stocks instantaneously.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {softwareFeatures.map((feat, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-cyan flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white/70 font-sans">{feat}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-5">
            <div className="glass-panel border border-white/5 rounded-3xl p-8 flex flex-col justify-between aspect-[4/3] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/10 to-transparent opacity-30" />
              <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest font-sans">Tech Division Showcase</span>
              <div className="space-y-4 relative z-10">
                <h3 className="text-2xl font-nevera font-bold text-white">EMR & EHR Software</h3>
                <p className="text-white/50 text-sm font-sans">
                  Enterprise clinic suites hosting real-time billing, telemedicine APIs, AI prescription builders, and cloud-synced patient directories.
                </p>
              </div>
              <div className="h-2 w-24 bg-accent-cyan rounded-full mt-6" />
            </div>
          </div>
        </div>

        {/* Division 2: Marketing Products */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-32 border-b border-white/5 pb-24">
          <div className="lg:col-span-5 order-last lg:order-first">
            <div className="glass-panel border border-white/5 rounded-3xl p-8 flex flex-col justify-between aspect-[4/3] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-violet/10 to-transparent opacity-30" />
              <span className="text-[10px] font-bold text-accent-violet uppercase tracking-widest font-sans">Growth Division Showcase</span>
              <div className="space-y-4 relative z-10">
                <h3 className="text-2xl font-nevera font-bold text-white">Medical Growth & SEO</h3>
                <p className="text-white/50 text-sm font-sans">
                  Ensuring your clinics are cited by AI bots and dominate Google search maps in your operational districts.
                </p>
              </div>
              <div className="h-2 w-24 bg-accent-violet rounded-full mt-6" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="w-12 h-12 rounded-xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center text-accent-violet">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-nevera font-bold text-white">
              Medical Patient Acquisition
            </h2>
            <p className="text-white/60 text-base leading-relaxed font-sans max-w-xl">
              We leverage data-driven strategies and Generative Engine Optimization (GEO) to connect doctors with active local patients searching for reliable medical care.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {marketingFeatures.map((feat, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-violet flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white/70 font-sans">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* HIPAA & Security Pillars */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-nevera font-bold text-white">Clinical Compliance & Safety</h2>
            <p className="text-white/40 text-sm font-sans mt-2">Certified platforms protecting patient privacy and clinician integrity.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceStandards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="glass-panel border border-white/5 p-6 rounded-2xl flex flex-col justify-between h-48">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent-cyan mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1 font-sans">{item.title}</h4>
                    <p className="text-white/50 text-xs font-sans leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      <ContactForm />
      <Footer />
    </main>
  );
}
