import React from 'react';
import { fivePhilosophyPrinciples } from '@/content/biography/dr-vishnu';
import { LocalizedText } from '@/components/ui/LocalizedCopy';

export function PhilosophySection() {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#ECE8DD]/55"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              <LocalizedText k="philosophyEyebrow" />
            </p>
            <h2
              id="philosophy-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.1] text-[#123D3A]"
            >
              <LocalizedText k="philosophyHeadline" />
            </h2>
            <p className="text-base leading-relaxed text-[#202523]">
              Proposed as an articulation of the clinical values expressed in Dr. Vishnu’s biography—subject to formal sign-off alongside final content approval.
            </p>
          </div>

          <ol className="lg:col-span-7 divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            {fivePhilosophyPrinciples.map((principle) => (
              <li
                key={principle.step}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-4">
                  <span className="font-serif text-lg font-semibold text-[#6B5836]">
                    {principle.step}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-[#123D3A]">
                    {principle.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-[15px] leading-relaxed text-[#202523]">
                  {principle.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
