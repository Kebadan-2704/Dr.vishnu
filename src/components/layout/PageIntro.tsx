import React from 'react';
import { PageIntroClient } from '@/components/layout/PageIntroClient';
import { HeroArchitecturalWash } from '@/components/ui/OrnateDecor';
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
  readonly tamilFolioCode?: string;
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
  tamilFolioCode,
}: PageIntroProps) {
  const breadcrumbLd = buildBreadcrumbJsonLd(breadcrumbs);

  return (
    <section className="relative overflow-hidden border-b border-[var(--hairline-light)] surface-paper-grid pt-7 pb-9 md:pt-10 md:pb-12">
      <HeroArchitecturalWash />
      <div className="relative z-10">
        <PageIntroClient
          breadcrumbs={breadcrumbs}
          eyebrow={eyebrow}
          tamilEyebrow={tamilEyebrow}
          title={title}
          tamilTitle={tamilTitle}
          lead={lead}
          tamilLead={tamilLead}
          folioCode={folioCode}
          tamilFolioCode={tamilFolioCode}
        />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </section>
  );
}
