'use client';

import React from 'react';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

export function IdentityStrip() {
  const { dict } = useLocale();

  return (
    <section
      id="identity-strip"
      aria-label="Clinical practice summary"
      className="border-b border-[var(--hairline-light)] bg-[#ECE8DD]/65"
    >
      <div className="editorial-container py-5 md:py-6">
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-4 lg:divide-x lg:divide-[var(--hairline-light)]">
          {dict.identityStrip.map((item, idx) => (
            <div key={item.label} className={idx > 0 ? 'lg:pl-5' : undefined}>
              <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-semibold text-[#6B5836]">
                <MonoTelemetry className="text-[#4E5955]">
                  0{idx + 1}
                </MonoTelemetry>
                <span>{item.label}</span>
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#123D3A] leading-snug">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
