'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { MaskedFrameReveal } from '@/components/motion/MotionPrimitives';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
import { useLocale } from '@/hooks/use-locale';

interface HeroSectionProps {
  readonly portraitSrc: string | null;
}

export function HeroSection({ portraitSrc }: HeroSectionProps) {
  const { dict } = useLocale();

  return (
    <section
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-[var(--hairline-light)] bg-[#F5F3ED]"
    >
      {/* Subtle architectural background reticle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
      >
        <div className="editorial-container relative h-full">
          <div className="absolute right-[12%] top-0 h-full w-px bg-[var(--hairline-light)] hidden lg:block" />
          <div className="absolute left-0 top-[22%] h-px w-full bg-[var(--hairline-light)]" />
        </div>
      </div>

      <div className="editorial-container relative z-10 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Oversized Editorial Typography */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#6B5836]">
              {dict.heroDescriptor}
            </p>

            <h1
              id="hero-headline"
              className="font-serif text-[length:var(--text-hero)] font-medium leading-[1.06] text-[#123D3A]"
            >
              <span className="block">{dict.heroLine1}</span>
              <span className="block">{dict.heroLine2}</span>
            </h1>

            <p className="prose-measure text-lg leading-relaxed text-[#202523]">
              {dict.heroSupporting}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="min-h-[50px] px-7 py-3 inline-flex items-center justify-center rounded-[4px] bg-[#123D3A] text-white text-base font-semibold hover:bg-[#0D2F2D] transition-colors"
              >
                {dict.heroPrimaryCta}
              </Link>
              <Link
                href="/appointment"
                className="min-h-[50px] px-7 py-3 inline-flex items-center justify-center rounded-[4px] border border-[#123D3A] bg-white/80 text-[#123D3A] text-base font-semibold hover:bg-[#E1EAE6] transition-colors"
              >
                {dict.heroSecondaryCta}
              </Link>
            </div>

            <div className="pt-6">
              <a
                href="#identity-strip"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-[#4E5955] hover:text-[#123D3A] min-h-[44px]"
              >
                <ArrowDown className="h-4 w-4 text-[#6B5836]" aria-hidden="true" />
                <span>{dict.heroScrollPrompt}</span>
              </a>
            </div>
          </div>

          {/* Right: Genuine Portrait Plate (or honest pending placeholder) */}
          <div className="lg:col-span-5">
            <MaskedFrameReveal>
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
                <AuthenticAssetPlaceholder
                  title="Dr. Vishnu"
                  caption="Official clinical portrait awaiting high-resolution photography from Bellie Dental Clinic. No stock photography or generated faces are substituted."
                  referenceCode="PORTRAIT PENDING"
                  aspectClass="aspect-[4/5]"
                />
              )}
            </MaskedFrameReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
