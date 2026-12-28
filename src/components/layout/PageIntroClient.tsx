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
  readonly tamilFolioCode?: string;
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
  tamilFolioCode,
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
        {(folioCode || tamilFolioCode) && (
          <MonoTelemetry className="text-[#7A5B28] mb-6 hidden sm:inline">
            {locale === 'ta' && tamilFolioCode ? tamilFolioCode : folioCode}
          </MonoTelemetry>
        )}
      </div>

      <div className="max-w-4xl space-y-4">
        <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
          {locale === 'ta' && tamilEyebrow ? tamilEyebrow : eyebrow}
        </p>
        <h1 className="font-serif text-[length:var(--text-h1)] font-medium leading-[1.03] tracking-[-0.028em] text-[#0D1E33]">
          {locale === 'ta' && tamilTitle ? tamilTitle : title}
        </h1>
        <p className="text-base sm:text-lg leading-[1.64] text-[#4B5866] max-w-[62ch]">
          {locale === 'ta' && tamilLead ? tamilLead : lead}
        </p>
      </div>
    </div>
  );
}
