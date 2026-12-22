import React from 'react';
import { ToothAnatomyExplorer } from '@/components/three/ToothAnatomyExplorer';
import { LocalizedText } from '@/components/ui/LocalizedCopy';

export function DentalAnatomySection() {
  return (
    <section
      aria-labelledby="anatomy-heading"
      className="editorial-section bg-[#102523] text-[#F5F3ED] border-b border-[var(--hairline-dark)]"
    >
      <div className="editorial-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#B49A70]">
              <LocalizedText k="anatomyEyebrow" />
            </p>
            <h2
              id="anatomy-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-white"
            >
              <LocalizedText k="anatomyHeadline" />
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#C9D8D3]">
              <LocalizedText k="anatomyLead" />
            </p>
          </div>
        </div>

        <ToothAnatomyExplorer />
      </div>
    </section>
  );
}
