'use client';

import React from 'react';
import { useLocale } from '@/hooks/use-locale';

export function GratitudeSection() {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="gratitude-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#123D3A] text-[#F5F3ED]"
    >
      <div className="editorial-container">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#DECAA6]">
            {dict.gratitudeEyebrow}
          </p>
          <h2 id="gratitude-heading" className="sr-only">
            {locale === 'ta' ? 'நன்றி தெரிவிப்பு' : 'Acknowledgements and gratitude'}
          </h2>
          <p className="font-serif text-2xl sm:text-3xl md:text-[2.25rem] leading-[1.32] text-white">
            &ldquo;{dict.gratitudeBody}&rdquo;
          </p>
          <div className="pt-2">
            <span className="inline-block h-px w-16 bg-[#B49A70]" aria-hidden="true" />
          </div>
          <p className="text-sm text-[#C9D8D3]">
            Dr. Vishnu &amp; the Bellie Dental Clinic team, Coimbatore
          </p>
        </div>
      </div>
    </section>
  );
}
