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
import { MobileActionBar } from '@/components/navigation/MobileActionBar';
import { getPublicClinicProfile } from '@/lib/governance';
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
    default: 'Dr. Vishnu · Bellie Dental, Coimbatore',
    template: '%s | Bellie Dental Clinic',
  },
  description:
    'Dr. Vishnu at Bellie Dental Clinic, R.S. Puram, Coimbatore (est. late 1960s). Root canal care, tooth preservation, implants & digital diagnostics.',
  keywords: [
    'Bellie Dental Clinic Coimbatore',
    'Dr. Vishnu Dentist Coimbatore',
    'Dental Clinic R.S. Puram Coimbatore',
    'Root Canal Treatment Coimbatore',
    'Tooth Preservation Dentist R.S. Puram',
    'Dental Implants Coimbatore',
    'Digital Dentistry CBCT Coimbatore',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: siteConfig.siteName,
    title: 'Dr. Vishnu — Bellie Dental Clinic, R.S. Puram, Coimbatore',
    description:
      'Calm, patient-centered dental care in R.S. Puram, Coimbatore — carrying forward a 50+ year clinical legacy in endodontics, tooth preservation, and restorative dentistry.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Dr. Vishnu — Bellie Dental Clinic, R.S. Puram, Coimbatore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Vishnu — Bellie Dental Clinic, R.S. Puram, Coimbatore',
    description:
      'Bellie Dental Clinic, R.S. Puram, Coimbatore (est. late 1960s). Root canal care, tooth preservation, implants & digital diagnostics.',
    images: ['/opengraph-image'],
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
  const clinic = getPublicClinicProfile();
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
      <body className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#16202C] pb-16 sm:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#0D1E33] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <LocaleProvider>
          <AppMotionProvider>
            <SmoothScrollProvider>
              <SiteHeader clinicPhone={clinic.phone} />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <SiteFooter />
              <MobileActionBar
                clinicPhone={clinic.phone}
                directionsUrl={clinic.directionsUrl}
              />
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
