import React from 'react';
import { PageIntroClient } from '@/components/layout/PageIntroClient';
import {
  buildBreadcrumbJsonLd,
  type BreadcrumbEntry,
} from '@/lib/seo/structured-data';

interface PageIntroProps {
  readonly breadcrumbs: readonly BreadcrumbEntry[];
  readonly eyebrow: string;
  readonly tamilEyebrow?: string;
  readonly title: string;
  readonly tamilTitle?: string;
  readonly lead: string;
  readonly tamilLead?: string;
  readonly folioCode?: string;
}

export function PageIntro({
  breadcrumbs,
  eyebrow,
  tamilEyebrow,
  title,
  tamilTitle,
  lead,
  tamilLead,
  folioCode,
}: PageIntroProps) {
  const breadcrumbLd = buildBreadcrumbJsonLd(breadcrumbs);

  return (
    <section className="border-b border-[var(--hairline-light)] bg-[#ECE8DD]/45 surface-paper-grid pt-7 pb-9 md:pt-11 md:pb-12">
      <PageIntroClient
        breadcrumbs={breadcrumbs}
        eyebrow={eyebrow}
        tamilEyebrow={tamilEyebrow}
        title={title}
        tamilTitle={tamilTitle}
        lead={lead}
        tamilLead={tamilLead}
        folioCode={folioCode}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </section>
  );
}
