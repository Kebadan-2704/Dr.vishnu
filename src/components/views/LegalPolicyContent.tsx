'use client';

import React from 'react';
import { useLocale } from '@/hooks/use-locale';

interface BilingualSection {
  readonly heading: { readonly en: string; readonly ta: string };
  readonly body: { readonly en: readonly string[]; readonly ta: readonly string[] };
}

interface LegalPolicyContentProps {
  readonly sections: readonly BilingualSection[];
}

export function LegalPolicyContent({ sections }: LegalPolicyContentProps) {
  const { locale } = useLocale();

  return (
    <section className="editorial-section">
      <div className="editorial-container max-w-3xl space-y-8 text-[17px] leading-relaxed text-[#16202C]">
        {sections.map((sec) => (
          <section key={sec.heading.en} className="space-y-3">
            <h2 className="font-serif text-3xl text-[#0D1E33] font-medium">
              {sec.heading[locale]}
            </h2>
            {sec.body[locale].map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}
