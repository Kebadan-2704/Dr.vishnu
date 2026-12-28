'use client';

import React from 'react';
import { useLocale } from '@/hooks/use-locale';

export function IdentityStrip() {
  const { dict } = useLocale();

  return (
    <section
      id="identity-strip"
      aria-label="Clinical practice summary"
      className="border-b border-[#D8D0C2] bg-white"
    >
      <div className="editorial-container py-4 sm:py-5">
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-4 lg:divide-x lg:divide-[var(--hairline-light)]">
          {dict.identityStrip.map((item, idx) => (
            <div
              key={item.label}
              className={`${idx > 0 ? 'lg:pl-6' : ''} ${
                idx < dict.identityStrip.length - 1 ? 'lg:pr-5' : ''
              }`.trim()}
            >
              <dt className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-[#B89352] shrink-0"
                />
                <span>{item.label}</span>
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#0D1E33] leading-snug">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
