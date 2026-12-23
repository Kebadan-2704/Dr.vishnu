'use client';

import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { useLocale } from '@/hooks/use-locale';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { LocalizedClinicAddress } from '@/components/ui/LocalizedCopy';

interface SiteFooterClientProps {
  readonly workingName: string;
  readonly profession: string;
  readonly approvedQualifications: readonly string[] | null;
  readonly clinicName: string;
  readonly address: {
    readonly line1: string;
    readonly area: string;
    readonly landmark: string;
    readonly city: string;
    readonly state: string;
    readonly country: string;
    readonly formatted: string;
  } | null;
  readonly workingHours: string | null;
  readonly currentYear: number;
}

export function SiteFooterClient({
  workingName,
  profession,
  approvedQualifications,
  clinicName,
  address,
  workingHours,
  currentYear,
}: SiteFooterClientProps) {
  const { locale, dict } = useLocale();

  const displayName = locale === 'ta' ? 'மருத்துவர் விஷ்ணு' : workingName;
  const displayProfession =
    locale === 'ta' ? 'பல் அறுவை சிகிச்சை நிபுணர்' : profession;
  const displayClinic =
    locale === 'ta' ? 'பெல்லி டென்டல் கிளினிக்' : clinicName;

  const portfolioLinks = [
    { href: '/about', label: { en: 'About Dr. Vishnu', ta: 'மருத்துவர் விஷ்ணு' } },
    { href: '/journey', label: { en: 'Professional Journey', ta: 'தொழில்முறை பயணம்' } },
    { href: '/legacy', label: { en: 'Family Legacy', ta: 'குடும்ப மரபு' } },
    { href: '/bellie-dental', label: { en: 'Bellie Dental Clinic', ta: 'பெல்லி டென்டல் கிளினிக்' } },
    { href: '/gallery', label: { en: 'Clinic Gallery', ta: 'புகைப்பட தொகுப்பு' } },
  ];

  const clinicalLinks = [
    { href: '/expertise', label: { en: 'Areas of Expertise', ta: 'சிகிச்சைத் துறைகள்' } },
    { href: '/technology', label: { en: 'Digital Dentistry', ta: 'டிஜிட்டல் பல் மருத்துவம்' } },
    { href: '/patient-resources', label: { en: 'Patient Resources', ta: 'நோயாளர் வழிகாட்டி' } },
    { href: '/insights', label: { en: 'Educational Articles', ta: 'மருத்துவக் கட்டுரைகள்' } },
    { href: '/faq', label: { en: 'Frequently Asked Questions', ta: 'அடிக்கடி கேட்கப்படும் கேள்விகள்' } },
    { href: '/appointment', label: { en: 'Appointment Inquiry', ta: 'நேர முன்பதிவு' } },
    { href: '/contact', label: { en: 'Contact & Directions', ta: 'தொடர்பு & வழிகாட்டி' } },
  ];

  const legalLinks = [
    { href: '/privacy', label: { en: 'Privacy Policy', ta: 'தனியுரிமைக் கொள்கை' } },
    { href: '/medical-disclaimer', label: { en: 'Medical Disclaimer', ta: 'மருத்துவ பொறுப்புத் துறப்பு' } },
    { href: '/accessibility', label: { en: 'Accessibility Statement', ta: 'அணுகல்தன்மை அறிக்கை' } },
  ];

  return (
    <footer className="bg-[#102523] text-[#F5F3ED] border-t border-[var(--hairline-dark)]">
      <div className="editorial-container py-14 md:py-16">
        {/* Top Monumental Identity Band */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--hairline-dark)]">
          <div>
            <MonoTelemetry className="text-[#DECAA6]">
              {locale === 'ta' ? 'துல்லியத்தின் கலை' : siteConfig.brandConcept} ·{' '}
              {dict.heroCoordinate}
            </MonoTelemetry>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl md:text-6xl text-white font-medium tracking-[-0.025em] leading-none">
              {displayName}
            </h2>
            <p className="mt-2 text-sm text-[#C9D8D3]">
              {displayProfession}
              {approvedQualifications ? ` · ${approvedQualifications.join(', ')}` : ''}
              {' · '}
              {displayClinic}
            </p>
          </div>
          <Link
            href="/appointment"
            className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center rounded-[4px] bg-[#F5F3ED] text-[#102523] text-sm font-semibold hover:bg-[#E1EAE6] transition-colors self-start md:self-auto"
          >
            {dict.contactAppointmentCta}
          </Link>
        </div>

        {/* 12-Column Swiss Navigation Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-[var(--hairline-dark)]">
          <div className="md:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DECAA6]">
              {displayClinic}
            </p>
            {address && (
              <div className="[&_address]:text-[#C9D8D3] [&_address]:mt-0">
                <LocalizedClinicAddress address={address} />
              </div>
            )}
            <p className="text-xs text-[#DECAA6]/90 leading-relaxed max-w-sm">
              {workingHours
                ? locale === 'ta'
                  ? `ஆலோசனை நேரம்: ${workingHours}`
                  : `Consultation hours: ${workingHours}`
                : dict.contactHoursPending}
            </p>
            {!approvedQualifications && (
              <p className="text-xs text-[#C9D8D3]/75 leading-relaxed max-w-sm">
                {locale === 'ta'
                  ? 'கல்வித் தகுதி மற்றும் மருத்துவப் பதிவு எண் விவரங்கள் நேரடி ஆவணச் சரிபார்ப்பிற்குப் பிறகே வெளியிடப்படும்.'
                  : 'Academic degree details and council registration identifiers are published only after direct verification.'}
              </p>
            )}
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.14em] text-[#DECAA6] font-semibold">
              {dict.footerPortfolioHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {portfolioLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-[#C9D8D3] hover:text-white transition-colors"
                  >
                    {link.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.14em] text-[#DECAA6] font-semibold">
              {dict.footerClinicalHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {clinicalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-[#C9D8D3] hover:text-white transition-colors"
                  >
                    {link.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.14em] text-[#DECAA6] font-semibold">
              {dict.footerComplianceHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-[#C9D8D3] hover:text-white transition-colors"
                  >
                    {link.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#C9D8D3]/80">
          <p>
            &copy; {currentYear} {displayName} &middot; {displayClinic}.{' '}
            {dict.footerLegalNote}
          </p>
          <MonoTelemetry className="text-[#C9D8D3]/70">
            {locale === 'ta'
              ? 'கோயம்புத்தூர் · தமிழ்நாடு · இந்தியா'
              : 'COIMBATORE · TAMIL NADU · INDIA'}
          </MonoTelemetry>
        </div>
      </div>
    </footer>
  );
}
