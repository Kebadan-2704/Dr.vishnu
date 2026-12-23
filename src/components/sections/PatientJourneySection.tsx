'use client';

import React, { useState } from 'react';
import { m } from 'motion/react';
import { patientJourneyStages } from '@/content/biography/dr-vishnu';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { MOTION_SPRINGS } from '@/lib/motion/tokens';
import { useLocale } from '@/hooks/use-locale';

export function PatientJourneySection() {
  const { locale, dict } = useLocale();
  const [selectedId, setSelectedId] = useState<string>(patientJourneyStages[0]!.id);
  const current =
    patientJourneyStages.find((stage) => stage.id === selectedId) ??
    patientJourneyStages[0]!;

  return (
    <section
      aria-labelledby="patient-journey-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F5F3ED]"
    >
      <div className="editorial-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">08</MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                {dict.journeyEyebrow}
              </p>
            </div>
            <KineticHeading
              as="h2"
              id="patient-journey-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.09] text-[#123D3A]"
            >
              {dict.journeyHeadline}
            </KineticHeading>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4E5955]">
              {dict.journeyNote}
            </p>
          </div>
        </div>

        {/* 5-Stage Architectural Index Selector */}
        <div
          role="tablist"
          aria-label={locale === 'ta' ? 'நோயாளர் ஆலோசனையின் ஐந்து நிலைகள்' : 'Five stages of patient consultation'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-y border-[var(--hairline-light-strong)] divide-y sm:divide-y-0 lg:divide-x divide-[var(--hairline-light)]"
        >
          {patientJourneyStages.map((stage) => {
            const active = stage.id === current.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(stage.id)}
                className={`relative min-h-[68px] p-4 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#123D3A] text-white'
                    : 'bg-transparent text-[#123D3A] hover:bg-[#ECE8DD]/70'
                }`}
              >
                {active && (
                  <m.span
                    layoutId="journey-active-tab"
                    transition={MOTION_SPRINGS.indicator}
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-[#B49A70]"
                  />
                )}
                <span
                  className={`block font-mono text-[11px] font-medium tracking-[0.12em] uppercase ${
                    active ? 'text-[#DECAA6]' : 'text-[#6B5836]'
                  }`}
                >
                  {dict.journeyStagePrefix} {stage.step}
                </span>
                <span className="mt-1 block font-serif text-lg font-medium leading-snug">
                  {locale === 'ta' ? stage.tamilTitle : stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Spread — 100% localized in both languages */}
        <div
          role="tabpanel"
          className="bg-[#FAF8F3] border border-[var(--hairline-light-strong)] rounded-[2px] p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8"
        >
          <div className="md:col-span-7 space-y-3">
            <MonoTelemetry className="text-[#6B5836]">
              {dict.journeyStagePrefix} {current.step} ·{' '}
              {locale === 'ta' ? current.title : current.tamilTitle}
            </MonoTelemetry>
            <h3 className="font-serif text-3xl text-[#123D3A] font-medium">
              {locale === 'ta' ? current.tamilTitle : current.title}
            </h3>
            <p className="pt-1 text-base leading-relaxed text-[#202523] prose-measure">
              {locale === 'ta' ? current.tamilSummary : current.summary}
            </p>
          </div>
          <div className="md:col-span-5 bg-[#E1EAE6]/55 border-l-2 border-[#123D3A] p-5 md:p-6">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#123D3A]">
              {dict.journeyPatientRoleHeading}
            </p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#202523]">
              {locale === 'ta' ? current.tamilPatientRole : current.patientRole}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
