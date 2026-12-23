'use client';

import React from 'react';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';
import type { BreadcrumbEntry } from '@/lib/seo/structured-data';

interface PageIntroClientProps {
  readonly breadcrumbs: readonly BreadcrumbEntry[];
  readonly eyebrow: string;
  readonly tamilEyebrow?: string;
  readonly title: string;
  readonly tamilTitle?: string;
  readonly lead: string;
  readonly tamilLead?: string;
  readonly folioCode?: string;
}

export function PageIntroClient({
  breadcrumbs,
  eyebrow,
  tamilEyebrow,
  title,
  tamilTitle,
  lead,
  tamilLead,
  folioCode,
}: PageIntroClientProps) {
  const { locale } = useLocale();

  const localizedBreadcrumbs = breadcrumbs.map((b, i) => {
    if (locale !== 'ta') return b;
    if (i === 0 && b.path === '/') return { ...b, name: 'முகப்பு' };
    if (i === breadcrumbs.length - 1 && tamilTitle) {
      return { ...b, name: tamilTitle };
    }
    return b;
  });

  return (
    <div className="editorial-container">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Breadcrumbs items={localizedBreadcrumbs} />
        {folioCode && (
          <MonoTelemetry className="text-[#6B5836] mb-6 hidden sm:inline">
            {folioCode}
          </MonoTelemetry>
        )}
      </div>

      <div className="max-w-4xl space-y-3.5">
        <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
          {locale === 'ta' && tamilEyebrow ? tamilEyebrow : eyebrow}
        </p>
        <h1 className="font-serif text-[length:var(--text-h1)] font-medium leading-[1.08] text-[#123D3A]">
          {locale === 'ta' && tamilTitle ? tamilTitle : title}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#202523] max-w-[64ch]">
          {locale === 'ta' && tamilLead ? tamilLead : lead}
        </p>
      </div>
    </div>
  );
}
