'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { educationalArticles } from '@/content/articles/insights';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

export function PatientEducationSection() {
  const { locale, dict } = useLocale();
  const leadArticle = educationalArticles[0]!;
  const restArticles = educationalArticles.slice(1);

  return (
    <section
      aria-labelledby="education-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#ECE8DD]/45"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--hairline-light)] pb-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">09</MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                {dict.educationEyebrow}
              </p>
            </div>
            <KineticHeading
              as="h2"
              id="education-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.09] text-[#123D3A]"
            >
              {dict.educationHeadline}
            </KineticHeading>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/patient-resources"
              className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#123D3A] hover:text-white transition-colors"
            >
              {dict.educationResourcesCta}
            </Link>
            <Link
              href="/insights"
              className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-1.5 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors"
            >
              <span>{dict.educationAllCta}</span>
              <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Broadsheet Asymmetric Spread: Featured Lead Monograph (5 cols) + Hairline Reading Ledger (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <article className="lg:col-span-5 border border-[var(--hairline-light-strong)] bg-[#FAF8F3] p-6 md:p-8 rounded-[2px] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--hairline-light)] pb-3">
                <MonoTelemetry className="text-[#6B5836]">
                  {locale === 'ta'
                    ? `முதன்மை · ${leadArticle.tamilCategory}`
                    : `FEATURED · ${leadArticle.category}`}
                </MonoTelemetry>
                <MonoTelemetry className="text-[#4E5955]">
                  {leadArticle.readingTimeMinutes}{' '}
                  {locale === 'ta' ? 'நிமிடம்' : 'MIN'}
                </MonoTelemetry>
              </div>
              <h3 className="font-serif text-3xl text-[#123D3A] font-medium leading-[1.15]">
                <Link
                  href={`/insights/${leadArticle.slug}`}
                  className="hover:underline decoration-[#B49A70] underline-offset-4"
                >
                  {locale === 'ta' ? leadArticle.tamilSummaryTitle : leadArticle.title}
                </Link>
              </h3>
              <p className="text-sm font-medium text-[#6B5836]">
                {locale === 'ta' ? leadArticle.title : leadArticle.tamilSummaryTitle}
              </p>
              <p className="text-[15px] leading-relaxed text-[#202523]">
                {locale === 'ta' ? leadArticle.tamilExcerpt : leadArticle.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--hairline-light)] flex items-center justify-between gap-3">
              <span className="text-xs text-[#4E5955]">
                {dict.educationLeadFooter}
              </span>
              <Link
                href={`/insights/${leadArticle.slug}`}
                className="editorial-link text-sm font-semibold text-[#123D3A] py-1 shrink-0"
              >
                {dict.educationReadCta}
              </Link>
            </div>
          </article>

          <ol className="lg:col-span-7 divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            {restArticles.map((article, idx) => (
              <li
                key={article.slug}
                className="group py-4 border-l-2 border-l-transparent hover:border-l-[#B49A70] pl-2 -ml-2 transition-colors"
              >
                <Link
                  href={`/insights/${article.slug}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-1"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <MonoTelemetry className="text-[#6B5836]">
                        0{idx + 2}
                      </MonoTelemetry>
                      <span className="text-xs uppercase tracking-wider font-semibold text-[#6B5836]">
                        {locale === 'ta' ? article.tamilCategory : article.category}
                      </span>
                      <MonoTelemetry className="text-[#4E5955]">
                        {article.readingTimeMinutes}{' '}
                        {locale === 'ta' ? 'நிமிட வாசிப்பு' : 'MIN READ'}
                      </MonoTelemetry>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#123D3A] font-medium transition-colors group-hover:text-[#0D2F2D]">
                      {locale === 'ta' ? article.tamilSummaryTitle : article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4E5955] leading-relaxed">
                      {locale === 'ta' ? article.tamilExcerpt : article.shortExcerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#123D3A] shrink-0">
                    <span>{dict.educationReadCta}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#6B5836] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
