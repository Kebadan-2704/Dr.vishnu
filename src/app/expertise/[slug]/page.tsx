import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/layout/PageIntro';
import { ClinicalReviewBanner } from '@/components/ui/ClinicalReviewBanner';
import { ExpertiseIllustration } from '@/components/medical/ClinicalIllustrations';
import { ToothAnatomyExplorer } from '@/components/three/ToothAnatomyExplorer';
import { ImplantExplorer } from '@/components/three/ImplantExplorer';
import { CbctEducationalDiagram } from '@/components/medical/CbctEducationalDiagram';
import { DigitalScanVisualizer } from '@/components/medical/DigitalScanVisualizer';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { expertiseAreas, getExpertiseBySlug } from '@/content/expertise/areas';

export function generateStaticParams() {
  return expertiseAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getExpertiseBySlug(slug);
  if (!area) {
    return { title: 'Clinical Area Not Found' };
  }
  return {
    title: area.title,
    description: area.summary,
    alternates: { canonical: `/expertise/${area.slug}` },
  };
}

export default async function ExpertiseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getExpertiseBySlug(slug);
  if (!area) {
    notFound();
  }

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Expertise', path: '/expertise' },
          { name: area.shortLabel, path: `/expertise/${area.slug}` },
        ]}
        eyebrow={`${area.shortLabel} · ${area.tamilTitle}`}
        title={area.title}
        lead={area.summary}
        folioCode={`DISCIPLINE · ${area.shortLabel.toUpperCase()}`}
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <ClinicalReviewBanner
                review={area.clinicalReview}
                disclaimer={area.nonDiagnosticDisclaimer}
              />

              <div className="space-y-4">
                <MonoTelemetry className="text-[#6B5836]">01 · OVERVIEW</MonoTelemetry>
                <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                  Clinical Overview
                </h2>
                <p className="text-[17px] leading-relaxed text-[#202523] prose-measure">
                  {area.editorialLead}
                </p>
              </div>

              <div className="space-y-3 border-t border-[var(--hairline-light)] pt-6">
                <MonoTelemetry className="text-[#6B5836]">02 · EVALUATION</MonoTelemetry>
                <h3 className="font-serif text-2xl text-[#123D3A] font-medium">
                  Key Clinical Considerations
                </h3>
                <ul className="space-y-3 list-disc pl-5 text-base leading-relaxed text-[#202523]">
                  {area.clinicalConsiderations.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-[var(--hairline-light)] pt-6">
                <MonoTelemetry className="text-[#6B5836]">03 · DIGITAL SUPPORT</MonoTelemetry>
                <h3 className="font-serif text-2xl text-[#123D3A] font-medium">
                  Role of Digital Planning
                </h3>
                <p className="text-base leading-relaxed text-[#202523] prose-measure">
                  {area.digitalIntegration}
                </p>
              </div>

              <div className="space-y-3 border-t border-[var(--hairline-light)] pt-6">
                <MonoTelemetry className="text-[#6B5836]">04 · MAINTENANCE</MonoTelemetry>
                <h3 className="font-serif text-2xl text-[#123D3A] font-medium">
                  Follow-Up &amp; Maintenance
                </h3>
                <p className="text-base leading-relaxed text-[#202523] prose-measure">
                  {area.recoveryAndFollowUp}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="bg-[#FAF8F3] border border-[var(--hairline-light-strong)] rounded-[2px] p-6">
                <div className="flex items-center justify-between border-b border-[var(--hairline-light)] pb-3 mb-4">
                  <MonoTelemetry className="text-[#6B5836]">
                    ANATOMICAL SCHEMATIC
                  </MonoTelemetry>
                  <MonoTelemetry className="text-[#4E5955]">
                    {area.shortLabel}
                  </MonoTelemetry>
                </div>
                <ExpertiseIllustration slug={area.slug} />
              </div>

              <div className="bg-[#102523] text-[#F5F3ED] rounded-[2px] p-6 space-y-4">
                <h3 className="font-serif text-2xl text-white font-medium">
                  Related Reading &amp; Consultation
                </h3>
                <p className="text-sm text-[#C9D8D3] leading-relaxed">
                  Review our companion patient guide or request a consultation callback with Bellie Dental Clinic.
                </p>
                <div className="flex flex-col gap-3 pt-1">
                  <Link
                    href={`/insights/${area.relatedArticleSlug}`}
                    className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-between rounded-[4px] bg-[#F5F3ED] text-[#102523] text-sm font-semibold hover:bg-[#E1EAE6]"
                  >
                    <span>Read companion patient article</span>
                    <ArrowUpRight className="h-4 w-4 text-[#123D3A]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/appointment"
                    className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-between rounded-[4px] border border-[#C9D8D3]/50 text-white text-sm font-semibold hover:bg-[#123D3A]"
                  >
                    <span>Request consultation callback</span>
                    <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {area.slug === 'root-canal-treatment' && (
            <div className="pt-8 border-t border-[var(--hairline-light-strong)]">
              <div className="bg-[#102523] p-5 sm:p-8 md:p-10 rounded-[2px]">
                <h2 className="font-serif text-3xl text-white font-medium mb-6">
                  Explore Internal Tooth &amp; Root Anatomy
                </h2>
                <ToothAnatomyExplorer />
              </div>
            </div>
          )}

          {area.slug === 'dental-implants' && (
            <div className="pt-8 border-t border-[var(--hairline-light-strong)]">
              <div className="bg-[#102523] p-5 sm:p-8 md:p-10 rounded-[2px]">
                <h2 className="font-serif text-3xl text-white font-medium mb-6">
                  Interactive Dental Implant Explorer
                </h2>
                <ImplantExplorer />
              </div>
            </div>
          )}

          {area.slug === 'digital-dentistry' && (
            <div className="pt-8 border-t border-[var(--hairline-light-strong)] space-y-8">
              <CbctEducationalDiagram />
              <DigitalScanVisualizer />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
