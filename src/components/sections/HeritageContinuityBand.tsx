'use client';

import React from 'react';
import Link from 'next/link';
import { SapphireGoldBackdrop } from '@/components/three/SapphireGoldBackdrop';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

interface Pillar {
  readonly index: string;
  readonly era: { readonly en: string; readonly ta: string };
  readonly figure: { readonly en: string; readonly ta: string };
  readonly role: { readonly en: string; readonly ta: string };
}

const GENERATIONAL_PILLARS: readonly Pillar[] = [
  {
    index: '01',
    era: { en: 'Foundation · Late 1960s', ta: 'நிறுவப்பட்ட காலம் · 1960-கள்' },
    figure: { en: 'Dr. Capt. R. Bellie', ta: 'டாக்டர் கேப்டன் ஆர். பெல்லி' },
    role: {
      en: 'Established Bellie Dental Clinic on Cowley Brown Road, R.S. Puram, shaping decades of ethical neighborhood dentistry.',
      ta: 'கோவை ஆர்.எஸ். புரம் கௌலி பிரவுன் ரோட்டில் பெல்லி டென்டல் கிளினிக்கை நிறுவி நம்பிக்கையான சேவைக்கு அடித்தளமிட்டவர்.',
    },
  },
  {
    index: '02',
    era: { en: 'Family Medical Heritage', ta: 'குடும்ப மருத்துவ மரபு' },
    figure: {
      en: 'Dr. K. N. Sengottaiyan & Dr. K. S. Sridhar',
      ta: 'டாக்டர் கே. என். செங்கோட்டையன் & டாக்டர் கே. எஸ். ஸ்ரீதர்',
    },
    role: {
      en: 'Two generations of physicians whose diagnostic discipline and humility toward patients shaped Dr. Vishnu’s upbringing.',
      ta: 'நோயாளர்களிடம் கனிவும் மருத்துவ ஒழுங்கும் கொண்ட இரு தலைமுறை மருத்துவர்கள் வழிகாட்டிய குடும்ப அறம்.',
    },
  },
  {
    index: '03',
    era: { en: 'Continuity · Today', ta: 'தொடர்ச்சி · இன்று' },
    figure: { en: 'Dr. Vishnu', ta: 'மருத்துவர் விஷ்ணு' },
    role: {
      en: 'Pairing conservative tooth preservation and endodontic precision with modern digital imaging at Bellie Dental Clinic.',
      ta: 'இயற்கைப் பல் பாதுகாப்பு, வேர் சிகிச்சைத் துல்லியம் மற்றும் நவீன டிஜிட்டல் பரிசோதனைகளை ஒருங்கிணைக்கும் பராமரிப்பு.',
    },
  },
] as const;

/**
 * Sovereign Sapphire continuity band anchoring the five-decade clinic lineage on the homepage.
 */
export function HeritageContinuityBand() {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="heritage-continuity-heading"
      className="relative overflow-hidden editorial-section border-b border-[var(--hairline-dark)] bg-[#0D1E33] text-[#F8F8F6]"
    >
      <SapphireGoldBackdrop mode="live" tone="sovereign" />
      <div className="editorial-container relative z-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[var(--hairline-dark)] pb-7">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#E8CC96]">
              {dict.legacyEyebrow}
            </p>
            <KineticHeading
              as="h2"
              id="heritage-continuity-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.06] text-white"
            >
              {dict.legacyHeadline}
            </KineticHeading>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-5">
            <Link
              href="/legacy"
              prefetch={false}
              className="editorial-link min-h-[44px] text-sm font-semibold text-[#E8CC96] hover:text-white"
            >
              <span>{dict.legacyCta}</span>
            </Link>
            <Link
              href="/journey"
              prefetch={false}
              className="editorial-link min-h-[44px] text-sm font-semibold text-[#CBD5E1] hover:text-white"
            >
              <span>
                {locale === 'ta' ? 'சிகிச்சைப் பயணம்' : 'Consultation journey'}
              </span>
            </Link>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-[var(--hairline-dark-strong)] border-b border-[var(--hairline-dark)] pb-2">
          {GENERATIONAL_PILLARS.map((item, idx) => (
            <li
              key={item.index}
              className={`py-7 md:py-4 space-y-3 ${
                idx > 0 ? 'md:pl-8' : ''
              } ${idx < GENERATIONAL_PILLARS.length - 1 ? 'md:pr-8' : ''}`}
            >
              <div className="flex items-center justify-between gap-2">
                <MonoTelemetry className="text-[#E8CC96]">{item.index}</MonoTelemetry>
                <span className="text-xs text-[#CBD5E1]">{item.era[locale]}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-[1.75rem] text-white font-medium leading-tight">
                {item.figure[locale]}
              </h3>
              <p className="text-sm leading-relaxed text-[#CBD5E1] prose-measure">
                {item.role[locale]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
