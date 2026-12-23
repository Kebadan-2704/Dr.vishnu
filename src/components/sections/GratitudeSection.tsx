'use client';

import React from 'react';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

export function GratitudeSection() {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="gratitude-heading"
      className="editorial-section border-b border-[var(--hairline-dark)] bg-[#102523] text-[#F5F3ED] relative overflow-hidden"
    >
      {/* Subtle architectural frame lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-6 border border-[var(--hairline-dark)] hidden md:block" />

      <div className="editorial-container relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6 py-4">
          <MonoTelemetry className="text-[#DECAA6]">
            {dict.gratitudeEyebrow}
          </MonoTelemetry>
          <h2 id="gratitude-heading" className="sr-only">
            {locale === 'ta' ? 'நன்றி தெரிவிப்பு' : 'Acknowledgements and gratitude'}
          </h2>
          <p className="font-serif text-2xl sm:text-3xl md:text-[2.35rem] leading-[1.3] text-white">
            &ldquo;{dict.gratitudeBody}&rdquo;
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <span className="inline-block h-px w-12 bg-[#B49A70]" aria-hidden="true" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#B49A70]" aria-hidden="true" />
            <span className="inline-block h-px w-12 bg-[#B49A70]" aria-hidden="true" />
          </div>
          <p className="text-sm text-[#C9D8D3]">
            {dict.gratitudeAttribution}
          </p>
        </div>
      </div>
    </section>
  );
}
