import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { ToothAnatomyExplorer } from '@/components/three/ToothAnatomyExplorer';
import { educationalArticles } from '@/content/articles/insights';
import { patientJourneyStages } from '@/content/biography/dr-vishnu';

export const metadata: Metadata = {
  title: 'Patient Resources & Education',
  description:
    'Patient-friendly dental education guides, interactive tooth anatomy explorer, consultation preparation tips, and bilingual FAQ for visitors in Coimbatore.',
  alternates: { canonical: '/patient-resources' },
};

export default function PatientResourcesPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Patient Resources', path: '/patient-resources' },
        ]}
        eyebrow="Patient Education Hub"
        title="Patient Resources"
        lead="Accessible educational materials designed to help patients and families prepare calmly for consultations and ask informed questions."
      />

      <section className="editorial-section space-y-14">
        <div className="editorial-container grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/insights"
            className="border border-[var(--hairline-light-strong)] bg-white p-6 rounded-[4px] hover:bg-[#ECE8DD]/60 transition-colors"
          >
            <p className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
              {educationalArticles.length} Guides
            </p>
            <h2 className="mt-1.5 font-serif text-2xl text-[#123D3A] font-medium">
              Educational Articles
            </h2>
            <p className="mt-2 text-sm text-[#4E5955]">
              Plain-language primers on root canals, implants, CBCT, intraoral scans, and sterilization.
            </p>
          </Link>

          <Link
            href="/faq"
            className="border border-[var(--hairline-light-strong)] bg-white p-6 rounded-[4px] hover:bg-[#ECE8DD]/60 transition-colors"
          >
            <p className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
              English &amp; தமிழ்
            </p>
            <h2 className="mt-1.5 font-serif text-2xl text-[#123D3A] font-medium">
              Searchable FAQ &amp; Glossary
            </h2>
            <p className="mt-2 text-sm text-[#4E5955]">
              Search common clinic, visit-preparation, and dental terminology questions in English or Tamil.
            </p>
          </Link>

          <Link
            href="/appointment"
            className="border border-[var(--hairline-light-strong)] bg-white p-6 rounded-[4px] hover:bg-[#ECE8DD]/60 transition-colors"
          >
            <p className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
              Consultation Prep
            </p>
            <h2 className="mt-1.5 font-serif text-2xl text-[#123D3A] font-medium">
              Request Consultation
            </h2>
            <p className="mt-2 text-sm text-[#4E5955]">
              Submit a preferred consultation date and session for clinic reception callback.
            </p>
          </Link>
        </div>

        <div className="editorial-container space-y-6">
          <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
            What Happens During a Typical Consultation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {patientJourneyStages.map((stage) => (
              <div
                key={stage.id}
                className="border border-[var(--hairline-light)] bg-white p-5 rounded-[4px] space-y-2"
              >
                <p className="text-xs font-semibold text-[#6B5836]">
                  STAGE {stage.step}
                </p>
                <h3 className="font-serif text-xl text-[#123D3A] font-medium">
                  {stage.title}
                </h3>
                <p className="text-xs text-[#6B5836]">{stage.tamilTitle}</p>
                <p className="text-sm text-[#4E5955] leading-relaxed">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#102523] py-14">
          <div className="editorial-container space-y-6">
            <h2 className="font-serif text-3xl text-white font-medium">
              Interactive Dental Anatomy Explorer
            </h2>
            <ToothAnatomyExplorer />
          </div>
        </div>
      </section>
    </>
  );
}
