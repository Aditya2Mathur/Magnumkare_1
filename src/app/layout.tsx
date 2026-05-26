import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import { LenisProvider } from '@/components/providers/LenisProvider';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });
const nevera = localFont({
  src: '../../public/font/Nevera-Regular.otf',
  variable: '--font-nevera',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.magnumkare.in'),
  title: {
    default: 'Digital Marketing Agency in India | MagnumKare',
    template: '%s | MagnumKare'
  },
  description: 'MagnumKare is a full-service digital agency in India offering SEO, social media management, website development, ERP software solutions, and Google/Meta ads.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.magnumkare.in',
    siteName: 'MagnumKare',
    title: 'Digital Marketing Agency in India | MagnumKare',
    description: 'MagnumKare is a full-service digital agency in India offering SEO, social media management, website development, ERP software solutions, and Google/Meta ads.',
    images: [
      {
        url: '/images/og-home.jpg',
        width: 1200,
        height: 630,
        alt: 'MagnumKare Digital Agency'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Marketing Agency in India | MagnumKare',
    description: 'MagnumKare is a full-service digital agency in India offering SEO, social media management, website development, ERP software solutions, and Google/Meta ads.',
    images: ['/images/og-home.jpg']
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "MagnumKare",
  "image": "https://www.magnumkare.in/hero-image.png",
  "url": "https://www.magnumkare.in",
  "telephone": "+918707665217",
  "email": "vivek@magnumkare.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Sector 1, Avas Vikas",
    "addressLocality": "Shahjahanpur",
    "addressRegion": "UP",
    "postalCode": "242001",
    "addressCountry": "IN"
  },
  "openingHours": "Mo-Fr 09:00-18:00",
  "sameAs": [
    "https://www.facebook.com/yourpage",
    "https://www.linkedin.com/company/magnumkare",
    "https://www.instagram.com/yourprofile"
  ]
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "MagnumKare",
  "url": "https://www.magnumkare.in",
  "logo": "https://www.magnumkare.in/hero-image.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "telephone": "+918707665217",
    "email": "vivek@magnumkare.com",
    "areaServed": "IN",
    "availableLanguage": ["English","Hindi"]
  },
  "sameAs": [
    "https://www.facebook.com/yourpage",
    "https://www.linkedin.com/company/magnumkare",
    "https://www.instagram.com/yourprofile"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.variable} ${outfit.variable} ${nevera.variable} font-sans antialiased bg-background text-foreground`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <div className="noise-overlay" />
          <CustomCursor />
          <LenisProvider>
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
