'use client';

import React from 'react';
import { fivePhilosophyPrinciples } from '@/content/biography/dr-vishnu';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

export function PhilosophySection() {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#ECE8DD]/55"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">05</MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                {dict.philosophyEyebrow}
              </p>
            </div>
            <KineticHeading
              as="h2"
              id="philosophy-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.08] text-[#123D3A]"
            >
              {dict.philosophyHeadline}
            </KineticHeading>
            <p className="text-base leading-relaxed text-[#202523] max-w-[42ch]">
              {dict.philosophyNote}
            </p>
          </div>

          <ol className="lg:col-span-7 divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            {fivePhilosophyPrinciples.map((principle) => (
              <li
                key={principle.step}
                className="group py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline border-l-2 border-l-transparent hover:border-l-[#B49A70] transition-colors hover:bg-[#FAF8F3]/65 px-3 -mx-3"
              >
                <div className="sm:col-span-5 flex items-baseline gap-4">
                  <MonoTelemetry className="text-[#6B5836]">
                    {principle.step}
                  </MonoTelemetry>
                  <h3 className="font-serif text-2xl font-medium text-[#123D3A] transition-colors group-hover:text-[#0D2F2D]">
                    {locale === 'ta' ? principle.tamilTitle : principle.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-[15px] leading-relaxed text-[#202523]">
                  {locale === 'ta'
                    ? principle.tamilDescription
                    : principle.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
