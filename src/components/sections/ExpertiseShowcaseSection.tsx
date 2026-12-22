import React from 'react';
import Link from 'next/link';
import { expertiseAreas } from '@/content/expertise/areas';
import { ExpertiseIllustration } from '@/components/medical/ClinicalIllustrations';
import { LocalizedText } from '@/components/ui/LocalizedCopy';

export function ExpertiseShowcaseSection() {
  const featured = expertiseAreas.find((a) => a.featured) ?? expertiseAreas[0]!;
  const secondary = expertiseAreas.filter((a) => a.slug !== featured.slug);

  return (
    <section
      aria-labelledby="expertise-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F5F3ED]"
    >
      <div className="editorial-container space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--hairline-light)] pb-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              <LocalizedText k="expertiseEyebrow" />
            </p>
            <h2
              id="expertise-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#123D3A]"
            >
              <LocalizedText k="expertiseHeadline" />
            </h2>
          </div>
          <Link
            href="/expertise"
            className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#123D3A] hover:text-white transition-colors self-start md:self-auto"
          >
            <LocalizedText k="expertiseViewAll" />
          </Link>
        </div>

        {/* Featured Root Canal Treatment Dossier (Asymmetric 7/5 layout) */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[var(--hairline-light-strong)] bg-white p-6 md:p-10 rounded-[4px]">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              Featured Discipline · {featured.shortLabel}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl text-[#123D3A] font-medium">
              {featured.title}
            </h3>
            <p className="text-base leading-relaxed text-[#202523]">
              {featured.editorialLead}
            </p>
            <p className="text-sm text-[#4E5955] leading-relaxed">
              Educational overview only — individualized treatment decisions follow clinical examination and diagnostic imaging where indicated.
            </p>
            <div className="pt-2">
              <Link
                href={`/expertise/${featured.slug}`}
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors"
              >
                Explore root canal care
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 bg-[#F5F3ED] p-4 md:p-6 rounded-[4px] border border-[var(--hairline-light)]">
            <ExpertiseIllustration slug={featured.slug} />
          </div>
        </article>

        {/* Secondary 2x2 Architectural Ledger (deliberately avoiding repetitive 3-col grids) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondary.map((area) => (
            <article
              key={area.slug}
              className="flex flex-col justify-between border border-[var(--hairline-light)] bg-white p-6 md:p-8 rounded-[4px]"
            >
              <div>
                <div className="mb-5 bg-[#F5F3ED]/70 border border-[var(--hairline-light)] rounded-[4px] p-4">
                  <ExpertiseIllustration slug={area.slug} />
                </div>
                <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                  {area.shortLabel}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl text-[#123D3A] font-medium">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#202523]">
                  {area.summary}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--hairline-light)] flex items-center justify-between gap-4">
                <Link
                  href={`/expertise/${area.slug}`}
                  className="min-h-[44px] inline-flex items-center font-semibold text-sm text-[#123D3A] underline decoration-[#B49A70] underline-offset-4 hover:text-[#0D2F2D]"
                >
                  Learn more about {area.shortLabel.toLowerCase()}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
