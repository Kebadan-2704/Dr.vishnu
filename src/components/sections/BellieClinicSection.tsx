'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import {
  MaskedFrameReveal,
} from '@/components/motion/MotionPrimitives';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { OrnatePhotoFrame } from '@/components/ui/OrnateDecor';
import { useLocale } from '@/hooks/use-locale';

export function BellieClinicSection() {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="clinic-showcase-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#EFECE5]"
    >
      <div className="editorial-container space-y-10 lg:space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[var(--hairline-light-strong)] pb-6">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
              {dict.clinicEyebrow}
            </p>
            <KineticHeading
              as="h2"
              id="clinic-showcase-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.06] text-[#0D1E33]"
            >
              {dict.clinicHeadline}
            </KineticHeading>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#4B5866]">
              {dict.clinicLead}
            </p>
          </div>
        </div>

        {/* Orientation-faithful Reception (portrait 3:4) + Paired Landscape Operatories (4:3) with Curtain Reveals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            <MaskedFrameReveal className="sm:col-span-6 flex">
              <figure data-cursor="Reception" className="w-full flex flex-col">
                <OrnatePhotoFrame className="flex-1 flex flex-col">
                  <div className="atelier-plate relative aspect-[3/4] sm:flex-1 sm:aspect-auto w-full min-h-[280px]">
                    <Image
                      src="/images/clinic/bellie-reception.webp"
                      alt="Warm welcoming front desk staff at Bellie Dental Clinic, R.S. Puram, Coimbatore"
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, 28vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 bottom-3 rounded-[2px] bg-[#081423]/92 px-2.5 py-1 text-[10px] font-mono tracking-wider text-[#F8F8F6] border border-[#B89352]/40">
                      {locale === 'ta' ? 'வரவேற்பு · ஆர்.எஸ். புரம்' : 'Reception · R.S. Puram'}
                    </span>
                  </div>
                </OrnatePhotoFrame>
              </figure>
            </MaskedFrameReveal>

            <div className="sm:col-span-6 flex flex-col gap-4 sm:gap-5">
              <MaskedFrameReveal>
                <OrnatePhotoFrame>
                  <div className="atelier-plate aspect-[4/3]" data-cursor="Operatory">
                    <Image
                      src="/images/clinic/operatory-consultation.webp"
                      alt="Warm wood-trimmed dental operatory suite during patient care at Bellie Dental Clinic"
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, 28vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </OrnatePhotoFrame>
              </MaskedFrameReveal>

              <MaskedFrameReveal>
                <OrnatePhotoFrame>
                  <div className="atelier-plate aspect-[4/3]" data-cursor="Care Suite">
                    <Image
                      src="/images/clinic/clinical-care-suite.webp"
                      alt="Clinical team performing restorative procedure under protective operatory lighting"
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, 28vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </OrnatePhotoFrame>
              </MaskedFrameReveal>
            </div>
          </div>

          {/* Hairline Comfort & Sterilization Ledger (zero repetitive white card wrapping) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-[var(--hairline-light-strong)] pt-6 lg:pt-0 lg:pl-10">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
                {locale === 'ta'
                  ? 'சுகாதாரம் & நோயாளர் வசதி நெறிமுறைகள்'
                  : 'Hygiene & patient comfort standards'}
              </p>

              <ol className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
                {dict.clinicHighlights.map((point, idx) => (
                  <li key={point} className="py-4 flex items-baseline gap-4">
                    <MonoTelemetry className="text-[#7A5B28] shrink-0">
                      0{idx + 1}
                    </MonoTelemetry>
                    <span className="text-[15px] sm:text-base leading-relaxed text-[#16202C]">
                      {point}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/bellie-dental"
                prefetch={false}
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center gap-2 rounded-[3px] border border-[#B89352]/45 shadow-[inset_0_1px_0_rgba(232,204,150,0.22)] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
              >
                <span>{dict.clinicExploreCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
              </Link>
              <Link
                href="/gallery"
                prefetch={false}
                className="editorial-link min-h-[44px] px-2 text-sm font-semibold text-[#0D1E33]"
              >
                {dict.clinicGalleryCta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
