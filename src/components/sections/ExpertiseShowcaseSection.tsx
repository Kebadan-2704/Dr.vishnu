'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { expertiseAreas } from '@/content/expertise/areas';
import { ExpertiseIllustration } from '@/components/medical/ClinicalIllustrations';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

export function ExpertiseShowcaseSection() {
  const { locale, dict } = useLocale();
  const featured = expertiseAreas.find((a) => a.featured) ?? expertiseAreas[0]!;
  const secondary = expertiseAreas.filter((a) => a.slug !== featured.slug);
  const [selectedSlug, setSelectedSlug] = useState(secondary[0]!.slug);

  const activeDiscipline =
    secondary.find((a) => a.slug === selectedSlug) ?? secondary[0]!;

  return (
    <section
      aria-labelledby="expertise-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F5F3ED]"
    >
      <div className="editorial-container space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--hairline-light)] pb-7">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">02</MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                {dict.expertiseEyebrow}
              </p>
            </div>
            <KineticHeading
              as="h2"
              id="expertise-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.09] text-[#123D3A]"
            >
              {dict.expertiseHeadline}
            </KineticHeading>
          </div>

          <Link
            href="/expertise"
            className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#123D3A] hover:text-white transition-colors self-start md:self-auto"
          >
            <span>{dict.expertiseViewAll}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 01 · Featured Root Canal Treatment Dossier */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center border-b border-[var(--hairline-light-strong)] pb-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">
                {dict.expertiseFeaturedTag}
              </MonoTelemetry>
              <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                {locale === 'ta' ? featured.tamilShortLabel : featured.shortLabel}
              </span>
            </div>
            <h3 className="font-serif text-3xl md:text-4xl text-[#123D3A] font-medium leading-[1.12]">
              {locale === 'ta' ? featured.tamilTitle : featured.title}
            </h3>
            <p className="text-base leading-relaxed text-[#202523] prose-measure">
              {locale === 'ta' ? featured.tamilEditorialLead : featured.editorialLead}
            </p>
            <p className="text-sm text-[#4E5955] leading-relaxed">
              {dict.expertiseFeaturedDisclaimer}
            </p>
            <div className="pt-2">
              <Link
                href={`/expertise/${featured.slug}`}
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors"
              >
                <span>{dict.expertiseFeaturedCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            data-cursor="inspect"
            className="lg:col-span-6 bg-[#FAF8F3] p-5 md:p-8 border border-[var(--hairline-light-strong)] rounded-[2px]"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--hairline-light)]">
              <MonoTelemetry className="text-[#6B5836]">
                {locale === 'ta' ? 'படம் 1.1 · வேர் குழாய் அமைப்பு' : 'FIG 1.1 · ENDODONTIC CANAL SEAL'}
              </MonoTelemetry>
              <MonoTelemetry className="text-[#4E5955]">
                {locale === 'ta' ? 'கடைவாய்ப்பல்' : 'MOLAR ANATOMY'}
              </MonoTelemetry>
            </div>
            <ExpertiseIllustration slug={featured.slug} />
          </div>
        </article>

        {/* 02–05 · Interactive Architectural Ledger + Live Schematic Preview (strict column alignment) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            {secondary.map((area, idx) => {
              const active = area.slug === activeDiscipline.slug;
              return (
                <div
                  key={area.slug}
                  className={`py-5 px-3 -mx-3 border-l-2 transition-colors ${
                    active
                      ? 'bg-[#E1EAE6]/60 border-l-[#B49A70]'
                      : 'border-l-transparent hover:bg-[#FAF8F3]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSlug(area.slug)}
                      className="flex-1 text-left cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <MonoTelemetry className="text-[#6B5836]">
                          0{idx + 2}
                        </MonoTelemetry>
                        <span className="text-xs uppercase tracking-[0.12em] font-semibold text-[#6B5836]">
                          {locale === 'ta' ? area.tamilShortLabel : area.shortLabel}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-2xl text-[#123D3A] font-medium transition-colors group-hover:text-[#0D2F2D]">
                        {locale === 'ta' ? area.tamilTitle : area.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#202523] max-w-[56ch]">
                        {locale === 'ta' ? area.tamilSummary : area.summary}
                      </p>
                    </button>

                    <Link
                      href={`/expertise/${area.slug}`}
                      className="min-h-[44px] px-4 py-2 inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--hairline-light-strong)] bg-white text-xs font-semibold text-[#123D3A] hover:bg-[#123D3A] hover:text-white transition-colors shrink-0 self-start sm:self-center"
                    >
                      <span>{dict.expertiseExploreCta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Live Schematic Plate synced to selected discipline */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 border border-[var(--hairline-light-strong)] bg-[#FAF8F3] p-6 rounded-[2px] space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--hairline-light)] pb-3">
              <MonoTelemetry className="text-[#6B5836]">
                {dict.expertisePreviewLabel}
              </MonoTelemetry>
              <MonoTelemetry className="text-[#4E5955]">
                {locale === 'ta' ? activeDiscipline.tamilShortLabel : activeDiscipline.shortLabel}
              </MonoTelemetry>
            </div>

            <div className="bg-white border border-[var(--hairline-light)] p-4 rounded-[2px]">
              <ExpertiseIllustration slug={activeDiscipline.slug} />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl text-[#123D3A] font-medium">
                {locale === 'ta' ? activeDiscipline.tamilTitle : activeDiscipline.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4E5955]">
                {locale === 'ta'
                  ? activeDiscipline.tamilDigitalIntegration
                  : activeDiscipline.digitalIntegration}
              </p>
              <div className="pt-2">
                <Link
                  href={`/expertise/${activeDiscipline.slug}`}
                  className="editorial-link min-h-[44px] text-sm font-semibold text-[#123D3A]"
                >
                  <span>{dict.expertiseReadOverviewCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#6B5836]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
