import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/layout/PageIntro';
import { educationalArticles } from '@/content/articles/insights';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';

export const metadata: Metadata = {
  title: 'Patient Education Articles & Insights',
  description:
    'Read clear educational articles on root canal treatment, dental implants, CBCT imaging, intraoral scanning, tooth preservation, and sterilization.',
  alternates: { canonical: '/insights' },
};

export default function InsightsPage() {
  const lead = educationalArticles[0]!;
  const remaining = educationalArticles.slice(1);

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
        ]}
        eyebrow="Patient Education"
        tamilEyebrow="நோயாளர் விழிப்புணர்வு"
        title="Dental Health Insights"
        tamilTitle="பல் ஆரோக்கியக் கட்டுரைகள்"
        lead="Balanced educational guides designed to help patients understand dental procedures, diagnostic imaging, and clinic hygiene clearly before consultations."
        tamilLead="வேர் சிகிச்சை, இம்பிளான்ட், CBCT பரிசோதனை மற்றும் கிருமி நீக்க முறைகளை எளிமையாகப் புரிந்துகொள்ள உதவும் கட்டுரைகள்."
        folioCode="LIBRARY · 07 GUIDES"
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-12">
          {/* Featured Monograph Article */}
          <article className="border border-[var(--hairline-light-strong)] bg-[#FAF8F3] p-6 md:p-10 rounded-[2px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider font-semibold text-[#6B5836]">
                <MonoTelemetry>01 · FEATURED</MonoTelemetry>
                <span>{lead.category}</span>
                <MonoTelemetry className="text-[#4E5955]">
                  {lead.readingTimeMinutes} MIN READ
                </MonoTelemetry>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl text-[#123D3A] font-medium leading-[1.12]">
                <Link
                  href={`/insights/${lead.slug}`}
                  className="hover:underline decoration-[#B49A70] underline-offset-4"
                >
                  {lead.title}
                </Link>
              </h2>
              <p className="text-sm font-medium text-[#6B5836]">
                {lead.tamilSummaryTitle}
              </p>
              <p className="text-base leading-relaxed text-[#202523] prose-measure">
                {lead.excerpt}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-4 border-t lg:border-t-0 lg:border-l border-[var(--hairline-light)] pt-5 lg:pt-0 lg:pl-8">
              <p className="text-xs text-[#4E5955] lg:text-right">
                {lead.clinicalReview.reviewerLabel}
              </p>
              <Link
                href={`/insights/${lead.slug}`}
                className="min-h-[46px] px-5 py-2.5 inline-flex items-center gap-2 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D]"
              >
                <span>Read guide</span>
                <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Hairline Broadsheet Reading Ledger */}
          <ol className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            {remaining.map((article, idx) => (
              <li
                key={article.slug}
                className="group py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
              >
                <div className="lg:col-span-3 flex items-center gap-3">
                  <MonoTelemetry className="text-[#6B5836]">
                    0{idx + 2}
                  </MonoTelemetry>
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#6B5836]">
                      {article.category}
                    </p>
                    <MonoTelemetry className="text-[#4E5955]">
                      {article.readingTimeMinutes} MIN READ
                    </MonoTelemetry>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-1.5">
                  <h2 className="font-serif text-2xl md:text-3xl text-[#123D3A] font-medium">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:underline decoration-[#B49A70] underline-offset-4"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-xs font-medium text-[#6B5836]">
                    {article.tamilSummaryTitle}
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#202523] prose-measure">
                    {article.excerpt}
                  </p>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="min-h-[44px] px-4 py-2 inline-flex items-center gap-1.5 rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#123D3A] hover:text-white transition-colors shrink-0"
                  >
                    <span>Read article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
