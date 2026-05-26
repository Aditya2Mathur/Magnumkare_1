import { clientsData } from '@/data/clients';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ArrowLeft, Globe, ExternalLink, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

// Generate static params for all known clients at build time
export function generateStaticParams() {
  return clientsData.map((client) => ({
    slug: client.slug,
  }));
}

export default async function ClientPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const client = clientsData.find((c) => c.slug === params.slug);

  if (!client) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#050505] relative overflow-hidden flex flex-col">
      <Navbar />
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-blue/10 rounded-full mix-blend-screen filter blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent-violet/10 rounded-full mix-blend-screen filter blur-[120px]" />
      </div>

      <div className="flex-grow pt-28 md:pt-40 pb-12 md:pb-20 relative z-10">
        <div className="container mx-auto px-6">
          
          <Link href="/#case-studies" className="inline-flex items-center text-white/60 hover:text-white mb-12 transition-colors group">
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>

          <div className="max-w-4xl">
            {client.isComingSoon && (
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white border border-white/20 text-sm font-medium mb-6">
                Project Coming Soon
              </div>
            )}
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
              {client.name}
            </h1>

            <div className="flex flex-wrap gap-3 mb-12">
              {client.services.map((service, i) => (
                <span key={i} className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/80 font-medium">
                  <CheckCircle2 className="w-4 h-4 mr-2 text-accent-cyan" />
                  {service}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-20">
              {client.websiteUrl && (
                <a 
                  href={client.websiteUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform"
                >
                  <Globe className="w-5 h-5 mr-2" />
                  Visit Website
                </a>
              )}
              
              {client.instagramUrl && (
                <a 
                  href={client.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/20 text-white font-bold hover:bg-white/5 transition-colors"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  View Instagram
                </a>
              )}
            </div>

            <div className="w-full aspect-[4/3] md:aspect-video rounded-3xl glass-panel border border-white/10 overflow-hidden relative group p-2">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <img 
                  src="/client-image.png" 
                  alt={`${client.name} Project Showcase`}
                  className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10" />
                <div className="absolute inset-0 bg-accent-cyan/10 mix-blend-overlay z-10" />
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
