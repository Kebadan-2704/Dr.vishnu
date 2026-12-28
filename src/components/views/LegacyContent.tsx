'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MaskedFrameReveal } from '@/components/motion/MotionPrimitives';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { OrnatePhotoFrame } from '@/components/ui/OrnateDecor';
import { useLocale } from '@/hooks/use-locale';

interface LegacyMember {
  readonly id: string;
  readonly generationLabel: string;
  readonly relation: string;
  readonly name: string;
  readonly summary: string;
}

interface LegacyContentProps {
  readonly familyLegacy: readonly LegacyMember[];
  readonly portraitSrc: string | null;
}

const LEGACY_TA: Record<
  string,
  {
    readonly gen: string;
    readonly relation: string;
    readonly name: string;
    readonly summary: string;
  }
> = {
  'dr-k-n-sengottaiyan': {
    gen: 'முதல் தலைமுறை',
    relation: 'தாத்தா',
    name: 'டாக்டர் கே. என். செங்கோட்டையன்',
    summary:
      'மருத்துவ ஒழுக்கம் மற்றும் நோயாளர்கள் மீது காட்டும் அக்கறையால் குடும்பத்தில் மருத்துவ சேவைக்கான அடித்தளத்தை அமைத்தவர்.',
  },
  'dr-k-s-sridhar': {
    gen: 'இரண்டாம் தலைமுறை',
    relation: 'தந்தை',
    name: 'டாக்டர் கே. எஸ். ஸ்ரீதர்',
    summary:
      'மருத்துவப் பொறுப்புணர்வு, தெளிவான சிந்தனை மற்றும் மனிதநேயத்துடன் கூடிய சேவைப் பாரம்பரியத்தைத் தொடர்ந்தவர்.',
  },
  'dr-vishnu': {
    gen: 'மூன்றாம் தலைமுறை',
    relation: 'பல் அறுவை சிகிச்சை நிபுணர்',
    name: 'மருத்துவர் விஷ்ணு',
    summary:
      'குடும்ப மருத்துவ அறநெறியுடன் நவீன பல் மருத்துவம், இயற்கைப் பல் பாதுகாப்பு மற்றும் அமைதியான நோயாளர் ஆலோசனையை இணைத்து கோவை பெல்லி டென்டல் கிளினிக்கில் பணியாற்றுகிறார்.',
  },
};

export function LegacyContent({
  familyLegacy,
  portraitSrc,
}: LegacyContentProps) {
  const { locale } = useLocale();

  return (
    <section className="editorial-section">
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)] py-10">
          {familyLegacy.map((member, idx) => {
            const taMember = LEGACY_TA[member.id];
            return (
              <article
                key={member.id}
                className={`flex flex-col justify-between gap-6 ${
                  idx === 0
                    ? 'lg:pr-10'
                    : idx === 1
                    ? 'lg:px-10 border-t lg:border-t-0 pt-8 lg:pt-0 border-[var(--hairline-light)]'
                    : 'lg:pl-10 border-t lg:border-t-0 pt-8 lg:pt-0 border-[var(--hairline-light)]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
                      {locale === 'ta' && taMember
                        ? `${taMember.gen} · ${taMember.relation}`
                        : `${member.generationLabel} · ${member.relation}`}
                    </p>
                    <MonoTelemetry className="text-[#4B5866]">
                      0{idx + 1}
                    </MonoTelemetry>
                  </div>

                  <h2 className="font-serif text-3xl text-[#0D1E33] font-medium">
                    {locale === 'ta' && taMember ? taMember.name : member.name}
                  </h2>

                  {member.id === 'dr-vishnu' && portraitSrc && (
                    <MaskedFrameReveal>
                      <OrnatePhotoFrame className="max-w-[268px]">
                        <div className="atelier-plate aspect-[2/3] w-full">
                          <Image
                            src={portraitSrc}
                            alt="Dr. Vishnu at Bellie Dental Clinic, Coimbatore"
                            fill
                            loading="eager"
                            sizes="(max-width: 1024px) 260px, 260px"
                            className="object-cover object-top"
                          />
                        </div>
                      </OrnatePhotoFrame>
                    </MaskedFrameReveal>
                  )}

                  <p className="text-base leading-relaxed text-[#16202C]">
                    {locale === 'ta' && taMember ? taMember.summary : member.summary}
                  </p>
                </div>

                <p className="pt-4 border-t border-[var(--hairline-light)] text-xs text-[#4B5866]">
                  {locale === 'ta'
                    ? 'மூன்று தலைமுறைகளாகத் தொடரும் நேர்மையான மருத்துவ சேவை.'
                    : 'Continuing ethical patient care across three generations.'}
                </p>
              </article>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/about"
            prefetch={false}
            className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[3px] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
          >
            {locale === 'ta'
              ? 'மருத்துவர் விஷ்ணுவின் சுயவிவரத்தைப் படிக்க'
              : 'Read Dr. Vishnu’s biography'}
          </Link>
          <Link
            href="/bellie-dental"
            prefetch={false}
            className="editorial-link min-h-[44px] px-2 text-sm font-semibold text-[#0D1E33]"
          >
            {locale === 'ta'
              ? 'பெல்லி டென்டல் கிளினிக் விவரங்கள்'
              : 'Explore Bellie Dental Clinic'}
          </Link>
        </div>
      </div>
    </section>
  );
}
