import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Manrope,
  Noto_Sans_Tamil,
} from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/config/site';
import { LocaleProvider } from '@/hooks/use-locale';
import {
  AppMotionProvider,
  PrecisionCursor,
} from '@/components/motion/MotionPrimitives';
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import {
  buildClinicJsonLd,
  buildDoctorPersonJsonLd,
  buildWebsiteJsonLd,
} from '@/lib/seo/structured-data';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-manrope',
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-noto-tamil',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  preload: true,
  variable: '--font-ibm-plex-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'Dr. Vishnu | Bellie Dental Clinic, Coimbatore — The Art of Precision',
    template: '%s | Dr. Vishnu — Bellie Dental Clinic',
  },
  description:
    'Personal medical portfolio of Dr. Vishnu, Dental Surgeon at Bellie Dental Clinic in R.S. Puram, Coimbatore. Focused on root canal care, tooth preservation, restorative dentistry, and digital treatment planning.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: siteConfig.siteName,
    title: 'Dr. Vishnu — Bellie Dental Clinic, Coimbatore',
    description:
      'A legacy of care. A vision for tomorrow. Combining clinical experience, modern dental technology, and patient-centered dentistry in Coimbatore.',
  },
  verification: siteConfig.googleSiteVerification
    ? { google: siteConfig.googleSiteVerification }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = [
    buildWebsiteJsonLd(),
    buildDoctorPersonJsonLd(),
    buildClinicJsonLd(),
  ];

  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${manrope.variable} ${notoTamil.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F5F3ED] text-[#202523]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-[#123D3A] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <LocaleProvider>
          <AppMotionProvider>
            <SmoothScrollProvider>
              <SiteHeader />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <SiteFooter />
              <PrecisionCursor />
            </SmoothScrollProvider>
          </AppMotionProvider>
        </LocaleProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </body>
    </html>
  );
}
