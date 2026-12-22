import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { expertiseAreas } from '@/content/expertise/areas';
import { ExpertiseIllustration } from '@/components/medical/ClinicalIllustrations';

export const metadata: Metadata = {
  title: 'Clinical Expertise',
  description:
    'Explore clinical areas of interest including root canal treatment, conservative dentistry, dental implants, restorative care, and digital dentistry at Bellie Dental Clinic, Coimbatore.',
  alternates: { canonical: '/expertise' },
};

export default function ExpertisePage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Clinical Expertise', path: '/expertise' },
        ]}
        eyebrow="Areas of Clinical Interest"
        title="Clinical Expertise"
        lead="Patient-centered focus across endodontics, tooth preservation, restorative rehabilitation, implant planning, and digital diagnostic support."
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-8">
          <div className="border border-[var(--hairline-light-strong)] bg-[#ECE8DD]/70 rounded-[4px] p-5 text-sm text-[#202523]">
            <strong>Clinical Scope Notice:</strong> These pages provide educational information on areas of clinical focus and await final clinic sign-off confirming the complete schedule of offered services prior to live publication. No section provides personalized diagnosis.
          </div>

          <div className="space-y-6">
            {expertiseAreas.map((area) => (
              <article
                key={area.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 md:p-8"
              >
                <div className="lg:col-span-5 bg-[#F5F3ED] border border-[var(--hairline-light)] rounded-[4px] p-4">
                  <ExpertiseIllustration slug={area.slug} />
                </div>
                <div className="lg:col-span-7 space-y-3">
                  <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                    {area.shortLabel}
                  </p>
                  <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                    {area.title}
                  </h2>
                  <p className="text-sm font-medium text-[#6B5836]">
                    {area.tamilTitle}
                  </p>
                  <p className="text-base leading-relaxed text-[#202523]">
                    {area.editorialLead}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/expertise/${area.slug}`}
                      className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D]"
                    >
                      Read educational overview
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
