'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import {
  EditorialReveal,
  MaskedFrameReveal,
} from '@/components/motion/MotionPrimitives';
import { ScrollParallaxPlate } from '@/components/motion/ScrollChoreography';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { OrnatePhotoFrame } from '@/components/ui/OrnateDecor';
import { useLocale } from '@/hooks/use-locale';

interface MeetDoctorSectionProps {
  readonly philosophyStatement: string;
}

export function MeetDoctorSection({
  philosophyStatement,
}: MeetDoctorSectionProps) {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="meet-doctor-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F8F8F6]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Authoritative Long-Form Editorial Narrative & Restrained Philosophy Quote */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
                {dict.meetDoctorEyebrow}
              </p>

              <KineticHeading
                as="h2"
                id="meet-doctor-heading"
                className={`font-medium leading-[1.06] text-[#0D1E33] ${
                  locale === 'ta'
                    ? 'font-sans text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.28]'
                    : 'font-serif text-[length:var(--text-h2)]'
                }`}
              >
                {dict.meetDoctorHeadline}
              </KineticHeading>
            </div>

            <EditorialReveal className="space-y-4 text-[16px] sm:text-[17px] leading-[1.68] text-[#4B5866] prose-measure">
              <p>{dict.meetDoctorBody1}</p>
              <p>{dict.meetDoctorBody2}</p>
            </EditorialReveal>

            <blockquote className="border-l-2 border-[#B89352] pl-5 py-1.5 space-y-1.5">
              <p
                className={`text-2xl sm:text-3xl text-[#0D1E33] ${
                  locale === 'ta' ? 'font-sans font-medium' : 'font-serif italic'
                }`}
              >
                &ldquo;{locale === 'ta' ? dict.philosophyHeadline : philosophyStatement}&rdquo;
              </p>
              <footer className="text-xs text-[#4B5866]">
                {dict.meetDoctorHeritageSummary}
              </footer>
            </blockquote>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                href="/about"
                prefetch={false}
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center gap-2 rounded-[3px] border border-[#B89352]/45 shadow-[inset_0_1px_0_rgba(232,204,150,0.22)] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
              >
                <span>{dict.meetDoctorCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
              </Link>
              <Link
                href="/legacy"
                prefetch={false}
                className="editorial-link min-h-[44px] px-1 text-sm font-semibold text-[#0D1E33]"
              >
                <span>{dict.meetDoctorJourneyCta}</span>
              </Link>
            </div>
          </div>

          {/* Right: Two-Scale Differential Parallax Photography Diptych */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-start">
            <MaskedFrameReveal className="col-span-2 sm:col-span-1">
              <ScrollParallaxPlate shiftY={-18}>
                <OrnatePhotoFrame>
                  <div className="atelier-plate aspect-[3/4]" data-cursor="Endodontics">
                    <Image
                      src="/images/doctor/dr-vishnu-endodontics.webp"
                      alt="Dr. Vishnu performing focused root canal care with coaxial lighting in Coimbatore"
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </OrnatePhotoFrame>
              </ScrollParallaxPlate>
            </MaskedFrameReveal>

            <MaskedFrameReveal className="col-span-2 sm:col-span-1 sm:mt-14">
              <ScrollParallaxPlate shiftY={20}>
                <OrnatePhotoFrame>
                  <div className="atelier-plate aspect-[3/4]" data-cursor="Loupes">
                    <Image
                      src="/images/doctor/dr-vishnu-restorative.webp"
                      alt="Dr. Vishnu preparing precision instrumentation with surgical loupes"
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </OrnatePhotoFrame>
              </ScrollParallaxPlate>
            </MaskedFrameReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
