'use client';

import React, { useState } from 'react';
import { patientJourneyStages } from '@/content/biography/dr-vishnu';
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
        <div className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
            {dict.journeyEyebrow}
          </p>
          <h2
            id="patient-journey-heading"
            className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#123D3A]"
          >
            {dict.journeyHeadline}
          </h2>
          <p className="text-base text-[#4E5955]">
            A general descriptive overview of how consultations are structured to support patient understanding and unhurried informed consent—not a fixed or guaranteed treatment sequence.
          </p>
        </div>

        {/* 5-Stage Interactive Selector */}
        <div
          role="tablist"
          aria-label="Five stages of patient consultation"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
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
                className={`min-h-[68px] p-4 text-left rounded-[4px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#123D3A] text-white border-[#123D3A]'
                    : 'bg-white text-[#123D3A] border-[var(--hairline-light)] hover:bg-[#ECE8DD]'
                }`}
              >
                <span
                  className={`block text-xs font-semibold tracking-widest ${
                    active ? 'text-[#DECAA6]' : 'text-[#6B5836]'
                  }`}
                >
                  STAGE {stage.step}
                </span>
                <span className="mt-1 block font-serif text-lg font-medium leading-snug">
                  {locale === 'ta' ? stage.tamilTitle : stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div
          role="tabpanel"
          className="border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8"
        >
          <div className="md:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              Stage {current.step} · Clinical Approach
            </p>
            <h3 className="font-serif text-3xl text-[#123D3A] font-medium">
              {current.title}
            </h3>
            <p className="text-sm text-[#6B5836] font-medium">{current.tamilTitle}</p>
            <p className="pt-2 text-base leading-relaxed text-[#202523]">
              {current.summary}
            </p>
          </div>
          <div className="md:col-span-5 bg-[#F5F3ED] border border-[var(--hairline-light)] rounded-[4px] p-5 md:p-6">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#123D3A]">
              How You Participate
            </p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#202523]">
              {current.patientRole}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
