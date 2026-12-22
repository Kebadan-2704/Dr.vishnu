import React from 'react';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import {
  buildBreadcrumbJsonLd,
  type BreadcrumbEntry,
} from '@/lib/seo/structured-data';

interface PageIntroProps {
  readonly breadcrumbs: readonly BreadcrumbEntry[];
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
}

export function PageIntro({ breadcrumbs, eyebrow, title, lead }: PageIntroProps) {
  const breadcrumbLd = buildBreadcrumbJsonLd(breadcrumbs);

  return (
    <section className="border-b border-[var(--hairline-light)] bg-[#ECE8DD]/45 pt-10 pb-12 md:pt-14 md:pb-16">
      <div className="editorial-container">
        <Breadcrumbs items={breadcrumbs} />
        <div className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-[3.4rem] font-medium leading-[1.08] text-[#123D3A]">
            {title}
          </h1>
          <p className="text-lg leading-relaxed text-[#202523]">{lead}</p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </section>
  );
}
