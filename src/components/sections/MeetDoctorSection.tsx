'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { EditorialReveal } from '@/components/motion/MotionPrimitives';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

interface MeetDoctorSectionProps {
  readonly philosophyStatement: string;
  readonly portraitSrc: string | null;
}

export function MeetDoctorSection({
  philosophyStatement,
  portraitSrc,
}: MeetDoctorSectionProps) {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="meet-doctor-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F5F3ED]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky left framing column — editorial monograph plate */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">01</MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                {dict.meetDoctorEyebrow}
              </p>
            </div>

            <KineticHeading
              as="h2"
              id="meet-doctor-heading"
              className={`font-medium leading-[1.09] text-[#123D3A] ${
                locale === 'ta'
                  ? 'font-sans text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.28]'
                  : 'font-serif text-[length:var(--text-h2)]'
              }`}
            >
              {dict.meetDoctorHeadline}
            </KineticHeading>

            {portraitSrc ? (
              <div className="aspect-[16/11] overflow-hidden rounded-[4px] border border-[var(--hairline-light-strong)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={portraitSrc}
                  alt="Dr. Vishnu consulting in Coimbatore"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <blockquote className="border-t border-b border-[var(--hairline-light-strong)] bg-[#FAF8F3] px-6 py-7 space-y-3">
                <MonoTelemetry className="text-[#6B5836]">
                  {dict.meetDoctorPlateLabel}
                </MonoTelemetry>
                <p
                  className={`text-2xl sm:text-3xl md:text-4xl leading-tight text-[#123D3A] ${
                    locale === 'ta' ? 'font-sans font-medium text-2xl' : 'font-serif italic'
                  }`}
                >
                  &ldquo;{locale === 'ta' ? dict.philosophyHeadline : philosophyStatement}&rdquo;
                </p>
                <footer className="text-xs text-[#4E5955] leading-relaxed">
                  {dict.meetDoctorQuoteCaption}
                </footer>
              </blockquote>
            )}
          </div>

          {/* Right editorial narrative */}
          <div className="lg:col-span-7 space-y-6 lg:pt-2">
            <EditorialReveal className="space-y-5 text-[17px] leading-relaxed text-[#202523] prose-measure">
              <p>{dict.meetDoctorBody1}</p>
              <p>{dict.meetDoctorBody2}</p>
              <p>{dict.meetDoctorBody3}</p>
            </EditorialReveal>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[var(--hairline-light)] py-6 my-6">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#6B5836]">
                  {dict.meetDoctorFoundationTitle}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#123D3A] leading-relaxed">
                  {dict.meetDoctorFoundationDetail}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#6B5836]">
                  {dict.meetDoctorConsultancyTitle}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#123D3A] leading-relaxed">
                  {dict.meetDoctorConsultancyDetail}
                </dd>
              </div>
            </dl>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors"
              >
                <span>{dict.meetDoctorCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
              </Link>
              <Link
                href="/journey"
                className="editorial-link min-h-[44px] px-2 text-sm font-semibold text-[#123D3A]"
              >
                <span>{dict.meetDoctorJourneyCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
