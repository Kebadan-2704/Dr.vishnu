import React from 'react';
import Link from 'next/link';
import { educationalArticles } from '@/content/articles/insights';
import { LocalizedText } from '@/components/ui/LocalizedCopy';

export function PatientEducationSection() {
  return (
    <section
      aria-labelledby="education-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#ECE8DD]/45"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--hairline-light)] pb-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              <LocalizedText k="educationEyebrow" />
            </p>
            <h2
              id="education-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#123D3A]"
            >
              <LocalizedText k="educationHeadline" />
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/patient-resources"
              className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#123D3A] hover:text-white transition-colors"
            >
              Patient resources
            </Link>
            <Link
              href="/insights"
              className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors"
            >
              All articles
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {educationalArticles.map((article, idx) => (
            <article
              key={article.slug}
              className={`border border-[var(--hairline-light)] bg-white p-6 rounded-[4px] flex flex-col justify-between ${
                idx === 0 ? 'md:col-span-2 md:p-8' : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5836] font-semibold uppercase tracking-wider">
                  <span>{article.category}</span>
                  <span>{article.readingTimeMinutes} min read</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl text-[#123D3A] font-medium">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="hover:underline decoration-[#B49A70] underline-offset-4"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#202523]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[var(--hairline-light)] flex items-center justify-between gap-3 text-xs text-[#4E5955]">
                <span>Pending clinical review by Dr. Vishnu</span>
                <Link
                  href={`/insights/${article.slug}`}
                  className="font-semibold text-[#123D3A] py-1 underline underline-offset-4"
                >
                  Read guide
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
