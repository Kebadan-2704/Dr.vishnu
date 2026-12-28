'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import {
  MagneticControl,
  MaskedFrameReveal,
} from '@/components/motion/MotionPrimitives';
import {
  HeroArchitecturalWash,
  OrnatePhotoFrame,
} from '@/components/ui/OrnateDecor';
import { SapphireGoldBackdrop } from '@/components/three/SapphireGoldBackdrop';
import { useLocale } from '@/hooks/use-locale';

const LazyHeroPrecisionInstrument = dynamic(
  () =>
    import('@/components/sections/HeroPrecisionInstrument').then(
      (mod) => mod.HeroPrecisionInstrument
    ),
  { ssr: false }
);

interface HeroSectionProps {
  readonly portraitSrc: string | null;
  readonly clinicPhone?: string | null;
  readonly directionsUrl?: string | null;
}

export function HeroSection({
  portraitSrc,
  clinicPhone = null,
  directionsUrl = null,
}: HeroSectionProps) {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-[#D8D0C2] bg-[#FCFBF8]"
    >
      <HeroArchitecturalWash />

      <div className="editorial-container relative z-10 py-5 sm:py-7 lg:py-8 xl:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center">
          {/* Left 7 Cols: Pearl-White Luminous Canvas, Sovereign Sapphire Serif Type & Gold-Trimmed Actions */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 lg:space-y-6">
            {/* Ornate Architectural Hairline Dateline with Sapphire & Champagne-Gold Emblem */}
            <div className="inline-flex items-center gap-3 rounded-[2px] border border-[#D8D0C2] bg-white/90 px-3.5 py-2 shadow-[0_6px_18px_-14px_rgba(8,20,35,0.2)]">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rotate-45 border border-[#B89352] bg-[#0D1E33] shrink-0"
              />
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.03em] text-[#7A5B28]">
                {locale === 'ta'
                  ? 'பெல்லி டென்டல் கிளினிக், ஆர்.எஸ். புரம் — 1960-கள் முதல்'
                  : 'Bellie Dental Clinic, R.S. Puram — Est. late 1960s'}
              </p>
            </div>

            <h1
              id="hero-headline"
              className={
                locale === 'ta'
                  ? 'font-sans font-semibold text-[#0D1E33] text-[clamp(1.65rem,3vw,3.1rem)] leading-[1.2] tracking-normal'
                  : 'font-serif font-medium text-[#0D1E33] text-[length:var(--text-hero)] leading-[0.95] tracking-[-0.03em]'
              }
            >
              <span className="block">{dict.heroLine1}</span>
              <span
                className={`block mt-1 ${
                  locale === 'ta'
                    ? 'text-[#1E3B5C]'
                    : 'italic font-normal text-[#1E3B5C]'
                }`}
              >
                {dict.heroLine2}
              </span>
            </h1>

            <p className="prose-measure text-[15.5px] sm:text-lg leading-[1.62] text-[#4B5866]">
              {dict.heroSupporting}
            </p>

            {/* Balanced Conversion Controls — Primary Midnight Sapphire + Gold Trim alongside Pearl-White Framed Action */}
            <div className="pt-0.5 flex flex-wrap items-center gap-3 sm:gap-4">
              {clinicPhone ? (
                <MagneticControl>
                  <a
                    href={`tel:${clinicPhone.replace(/\s+/g, '')}`}
                    data-cursor="Call"
                    className="min-h-[48px] px-6 py-2.5 inline-flex items-center justify-center gap-2 rounded-[3px] border border-[#B89352]/65 bg-[#0D1E33] text-white text-sm sm:text-base font-semibold shadow-[0_12px_28px_-14px_rgba(8,20,35,0.5),inset_0_1px_0_rgba(232,204,150,0.3)] hover:bg-[#071322] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
                    <span>
                      {dict.heroCallCta} · {clinicPhone}
                    </span>
                  </a>
                </MagneticControl>
              ) : (
                <MagneticControl>
                  <Link
                    href="/appointment"
                    prefetch={false}
                    data-cursor="Book"
                    className="min-h-[48px] px-6 py-2.5 inline-flex items-center justify-center gap-2.5 rounded-[3px] border border-[#B89352]/65 bg-[#0D1E33] text-white text-sm sm:text-base font-semibold shadow-[0_12px_28px_-14px_rgba(8,20,35,0.5),inset_0_1px_0_rgba(232,204,150,0.3)] hover:bg-[#071322] transition-colors"
                  >
                    <span>{dict.heroSecondaryCta}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
                  </Link>
                </MagneticControl>
              )}

              {clinicPhone ? (
                <Link
                  href="/appointment"
                  prefetch={false}
                  className="min-h-[48px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-[3px] border border-[#B89352]/65 bg-white text-[#0D1E33] text-sm sm:text-base font-semibold hover:bg-[#EFECE5] transition-colors"
                >
                  <span>{dict.heroSecondaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#7A5B28]" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href="/about"
                  prefetch={false}
                  className="min-h-[48px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-[3px] border border-[#B89352]/65 bg-white text-[#0D1E33] text-sm sm:text-base font-semibold hover:bg-[#EFECE5] transition-colors"
                >
                  <span>{dict.heroPrimaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#7A5B28]" aria-hidden="true" />
                </Link>
              )}
            </div>

            {directionsUrl && (
              <div className="pt-1 hidden sm:flex items-center gap-3 border-t border-[#E5DEC9] max-w-[44ch]">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs font-medium text-[#4B5866] hover:text-[#0D1E33] min-h-[44px] inline-flex items-center gap-2"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#7A5B28] shrink-0" aria-hidden="true" />
                  <span>{dict.heroDirectionsCta}</span>
                </a>
              </div>
            )}
          </div>

          {/* Right 5 Cols: Abyssal Sapphire & Flowing Champagne-Gold Exhibition Monolith (Unclipped Above the Fold) */}
          <div className="lg:col-span-5">
            {portraitSrc ? (
              <MaskedFrameReveal>
                <figure
                  data-cursor="Portrait"
                  className="mx-auto lg:ml-auto lg:mr-0 max-w-[300px] sm:max-w-[318px] lg:max-w-[316px] xl:max-w-[342px]"
                >
                  <OrnatePhotoFrame variant="dark">
                    <div className="relative rounded-[2px] bg-[#081423] p-2.5 sm:p-3 overflow-hidden">
                      <SapphireGoldBackdrop mode="svg" tone="abyss" intensity="rich" />

                      <div className="relative z-10 atelier-plate aspect-[2/3] w-full rounded-[2px] border border-[#B89352]/40 overflow-hidden bg-[#0F233A]">
                        <Image
                          src={portraitSrc}
                          alt="Dr. Vishnu, Dental Surgeon at Bellie Dental Clinic in R.S. Puram, Coimbatore"
                          fill
                          priority
                          sizes="(max-width: 1024px) 92vw, 340px"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      </div>

                      <figcaption className="relative z-10 mt-2.5 pt-2.5 border-t border-[#B89352]/35 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-serif text-lg sm:text-xl font-medium text-white leading-tight">
                            {dict.heroPortraitCaptionTitle}
                          </p>
                          <p className="text-[11.5px] text-[#CBD5E1] mt-0.5 leading-snug">
                            {locale === 'ta'
                              ? 'பல் அறுவை சிகிச்சை நிபுணர் · பெல்லி டென்டல் கிளினிக்'
                              : 'Dental Surgeon · Bellie Dental Clinic'}
                          </p>
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#E8CC96] border border-[#B89352]/55 bg-[#0D1E33] px-2 py-0.5 rounded-[2px] shrink-0">
                          {locale === 'ta' ? 'ஆர்.எஸ். புரம்' : 'R.S. PURAM'}
                        </span>
                      </figcaption>
                    </div>
                  </OrnatePhotoFrame>
                </figure>
              </MaskedFrameReveal>
            ) : (
              <LazyHeroPrecisionInstrument />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
