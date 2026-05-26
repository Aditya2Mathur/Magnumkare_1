import Link from 'next/link';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-32 pb-12 overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">
          <div className="lg:col-span-1">
            <Link href="/" className="text-3xl font-bold tracking-tighter mb-6 block">
              Magnum<span className="text-gradient">Kare</span>
            </Link>
            <p className="text-white/60 text-lg mb-8 max-w-sm">
              Your one-stop digital agency for smart and effective digital solutions.
            </p>
            <div className="flex space-x-4">
              <MagneticButton>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all">
                  X
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all">
                  In
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all">
                  Ig
                </a>
              </MagneticButton>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="#software" className="hover:text-white transition-colors">Clinic & Pharmacy Software</Link></li>
              <li><Link href="#marketing" className="hover:text-white transition-colors">Medical SEO & Patient Acquisition</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Healthcare Digital Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Address</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li>
                <span className="block text-white mb-1 font-medium">Shahjahanpur Office</span>
                Sector 1, Avas Vikas, Shahjahanpur<br />Uttar Pradesh 242001
              </li>
              <li>
                <span className="block text-white mb-1 mt-4 font-medium">Bengaluru Office</span>
                Electronics City Phase 1,<br />Bengaluru, Karnataka 560100
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li>
                <a href="mailto:vivek@magnumkare.com" className="hover:text-white transition-colors block">vivek@magnumkare.com</a>
                <a href="callto:+918707665217" className="hover:text-white transition-colors block mt-1">+91 87076 65217</a>
              </li>
              <li className="pt-2">
                <a href="mailto:aditya@magnumkare.in" className="hover:text-white transition-colors block">aditya@magnumkare.in</a>
                <a href="callto:+917834881186" className="hover:text-white transition-colors block mt-1">+91 78348 81186</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} MagnumKare. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
