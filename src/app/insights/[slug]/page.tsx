import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageIntro } from '@/components/layout/PageIntro';
import { ClinicalReviewBanner } from '@/components/ui/ClinicalReviewBanner';
import {
  educationalArticles,
  getArticleBySlug,
} from '@/content/articles/insights';
import { buildArticleJsonLd } from '@/lib/seo/structured-data';

export function generateStaticParams() {
  return educationalArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const articleLd = buildArticleJsonLd(article);
  const otherArticles = educationalArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: article.title, path: `/insights/${article.slug}` },
        ]}
        eyebrow={`${article.category} · ${article.readingTimeMinutes} min read`}
        title={article.title}
        lead={article.excerpt}
        folioCode={`GUIDE · ${article.readingTimeMinutes} MIN READ`}
      />

      <article className="editorial-section">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-8">
            <ClinicalReviewBanner
              review={article.clinicalReview}
              disclaimer="Educational resource only — does not diagnose any dental condition or substitute for a clinical evaluation."
            />

            <div className="border border-[var(--hairline-light)] bg-white rounded-[4px] p-6 space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                Key Takeaways · {article.tamilSummaryTitle}
              </p>
              <ul className="space-y-2 list-disc pl-5 text-base text-[#202523]">
                {article.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            {article.bodySections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                  {sec.heading}
                </h2>
                <div className="space-y-4 text-[17px] leading-relaxed text-[#202523] prose-measure">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            <section className="border-t border-[var(--hairline-light-strong)] pt-6 space-y-3">
              <h2 className="font-serif text-2xl text-[#123D3A] font-medium">
                Helpful Questions to Ask During Your Consultation
              </h2>
              <ul className="space-y-2 list-disc pl-5 text-base text-[#202523]">
                {article.questionsForConsultation.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-[#102523] text-[#F5F3ED] p-6 rounded-[4px] space-y-4">
              <h3 className="font-serif text-2xl text-white font-medium">
                Discuss Your Oral Health
              </h3>
              <p className="text-sm text-[#C9D8D3] leading-relaxed">
                Individual teeth vary considerably. Arrange an unhurried clinical evaluation at Bellie Dental Clinic, R.S. Puram, Coimbatore.
              </p>
              <Link
                href="/appointment"
                className="w-full min-h-[46px] px-5 py-2.5 inline-flex items-center justify-center rounded-[4px] bg-[#F5F3ED] text-[#102523] text-sm font-semibold"
              >
                Request consultation callback
              </Link>
            </div>

            <div className="border border-[var(--hairline-light-strong)] bg-white p-6 rounded-[4px] space-y-4">
              <h3 className="font-serif text-xl text-[#123D3A] font-medium">
                Further Patient Reading
              </h3>
              <ul className="space-y-3 text-sm">
                {otherArticles.map((other) => (
                  <li
                    key={other.slug}
                    className="border-b border-[var(--hairline-light)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <Link
                      href={`/insights/${other.slug}`}
                      className="font-medium text-[#123D3A] hover:underline"
                    >
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
        />
      </article>
    </>
  );
}
