import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { educationalArticles } from '@/content/articles/insights';

export const metadata: Metadata = {
  title: 'Patient Education Articles & Insights',
  description:
    'Read clear educational articles on root canal treatment, dental implants, CBCT imaging, intraoral scanning, tooth preservation, and sterilization.',
  alternates: { canonical: '/insights' },
};

export default function InsightsPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
        ]}
        eyebrow="Patient Education"
        title="Dental Health Insights"
        lead="Balanced educational guides designed to help patients understand procedures, diagnostic imaging, and clinic hygiene—subject to clinical review by Dr. Vishnu prior to final launch."
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationalArticles.map((article, idx) => (
              <article
                key={article.slug}
                className={`border border-[var(--hairline-light-strong)] bg-white p-6 md:p-8 rounded-[4px] flex flex-col justify-between gap-4 ${
                  idx === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider font-semibold text-[#6B5836]">
                    <span>{article.category}</span>
                    <span>{article.readingTimeMinutes} min read</span>
                  </div>
                  <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:underline decoration-[#B49A70] underline-offset-4"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-sm font-medium text-[#6B5836]">
                    {article.tamilSummaryTitle}
                  </p>
                  <p className="text-base leading-relaxed text-[#202523]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--hairline-light)] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#4E5955]">
                    {article.clinicalReview.reviewerLabel}
                  </span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="min-h-[44px] px-4 py-2 inline-flex items-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold shrink-0"
                  >
                    Read article
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
