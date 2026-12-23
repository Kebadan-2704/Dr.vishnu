'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { MagneticControl } from '@/components/motion/MotionPrimitives';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { HeroPrecisionInstrument } from '@/components/sections/HeroPrecisionInstrument';
import { useLocale } from '@/hooks/use-locale';

interface HeroSectionProps {
  readonly portraitSrc: string | null;
}

export function HeroSection({ portraitSrc }: HeroSectionProps) {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-[var(--hairline-light)] bg-[#F5F3ED] surface-paper-grid"
    >
      {/* Subtle architectural margin guides on large desktop only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <div className="editorial-container relative h-full">
          <div className="absolute left-[58.333%] top-0 h-full w-px bg-[var(--hairline-light)]" />
        </div>
      </div>

      <div className="editorial-container relative z-10 py-5 sm:py-10 md:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center">
          {/* Left: Monumental Editorial Typography — immediate render for sub-500ms LCP */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-6 lg:pr-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[var(--hairline-light)] pb-2.5 sm:pb-3.5">
              <MonoTelemetry className="text-[#6B5836]">
                <span className="sm:hidden">
                  {locale === 'ta' ? 'ஆர்.எஸ். புரம் · கோவை' : 'R.S. PURAM · COIMBATORE'}
                </span>
                <span className="hidden sm:inline">{dict.heroCoordinate}</span>
              </MonoTelemetry>
              <span aria-hidden="true" className="hidden md:inline text-[#B49A70]">
                ·
              </span>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] uppercase text-[#123D3A]">
                {dict.heroDescriptor}
              </p>
            </div>

            <h1
              id="hero-headline"
              className={
                locale === 'ta'
                  ? 'font-sans font-semibold text-[#123D3A] text-[clamp(1.5rem,2.65vw,2.65rem)] leading-[1.26] tracking-normal'
                  : 'font-serif font-medium text-[#123D3A] text-[length:var(--text-hero)] leading-[1.01] tracking-[-0.026em]'
              }
            >
              <span className="block">{dict.heroLine1}</span>
              <span className="block text-[#123D3A]/88">{dict.heroLine2}</span>
            </h1>

            <p className="prose-measure text-[15px] sm:text-lg leading-[1.55] sm:leading-relaxed text-[#202523]">
              {dict.heroSupporting}
            </p>

            {/* Primary CTA Buttons visible above the fold even at 320x568 */}
            <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-2.5 sm:gap-4">
              <MagneticControl>
                <Link
                  href="/appointment"
                  className="min-h-[44px] sm:min-h-[50px] px-4 sm:px-7 py-2 sm:py-3 inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#123D3A] text-white text-sm sm:text-base font-semibold hover:bg-[#0D2F2D] transition-colors"
                >
                  <span>{dict.heroSecondaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
                </Link>
              </MagneticControl>

              <Link
                href="/about"
                className="min-h-[44px] sm:min-h-[50px] px-4 sm:px-6 py-2 sm:py-3 inline-flex items-center justify-center rounded-[4px] border border-[var(--hairline-light-strong)] bg-[#FAF8F3] text-[#123D3A] text-sm sm:text-base font-semibold hover:bg-[#E1EAE6] transition-colors"
              >
                {dict.heroPrimaryCta}
              </Link>
            </div>

            <div className="hidden sm:block pt-3">
              <a
                href="#identity-strip"
                className="editorial-link text-xs uppercase tracking-[0.14em] font-medium text-[#4E5955] hover:text-[#123D3A] min-h-[44px]"
              >
                <ArrowDown className="h-3.5 w-3.5 text-[#6B5836]" aria-hidden="true" />
                <span>{dict.heroScrollPrompt}</span>
              </a>
            </div>
          </div>

          {/* Right: Genuine Portrait when supplied OR Optical Precision Focal Instrument */}
          <div className="lg:col-span-5">
            {portraitSrc ? (
              <div className="relative overflow-hidden rounded-[4px] border border-[var(--hairline-light-strong)] bg-[#ECE8DD] aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={portraitSrc}
                  alt="Dr. Vishnu, Dental Surgeon at Bellie Dental Clinic, Coimbatore"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <HeroPrecisionInstrument />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
