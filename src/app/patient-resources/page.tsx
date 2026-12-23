import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/layout/PageIntro';
import { ToothAnatomyExplorer } from '@/components/three/ToothAnatomyExplorer';
import { educationalArticles } from '@/content/articles/insights';
import { patientJourneyStages } from '@/content/biography/dr-vishnu';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';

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
        folioCode="HUB · EDUCATION"
      />

      <section className="editorial-section space-y-14">
        {/* 3-Column Hairline Index */}
        <div className="editorial-container grid grid-cols-1 md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
          <Link
            href="/insights"
            className="group py-6 md:pr-8 hover:bg-[#FAF8F3] transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <MonoTelemetry className="text-[#6B5836]">
                01 · {educationalArticles.length} GUIDES
              </MonoTelemetry>
              <h2 className="mt-2 font-serif text-2xl text-[#123D3A] font-medium">
                Educational Articles
              </h2>
              <p className="mt-2 text-sm text-[#4E5955] leading-relaxed">
                Plain-language primers on root canals, implants, CBCT, intraoral scans, and sterilization.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#123D3A]">
              <span>Browse articles</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#6B5836] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/faq"
            className="group py-6 md:px-8 hover:bg-[#FAF8F3] transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <MonoTelemetry className="text-[#6B5836]">
                02 · ENGLISH &amp; தமிழ்
              </MonoTelemetry>
              <h2 className="mt-2 font-serif text-2xl text-[#123D3A] font-medium">
                Searchable FAQ &amp; Glossary
              </h2>
              <p className="mt-2 text-sm text-[#4E5955] leading-relaxed">
                Search common clinic, visit-preparation, and dental terminology questions in English or Tamil.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#123D3A]">
              <span>Search FAQ &amp; glossary</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#6B5836] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/appointment"
            className="group py-6 md:pl-8 hover:bg-[#FAF8F3] transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <MonoTelemetry className="text-[#6B5836]">
                03 · CONSULTATION PREP
              </MonoTelemetry>
              <h2 className="mt-2 font-serif text-2xl text-[#123D3A] font-medium">
                Request Consultation
              </h2>
              <p className="mt-2 text-sm text-[#4E5955] leading-relaxed">
                Submit a preferred consultation date and session for clinic reception callback.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#123D3A]">
              <span>Request callback</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#6B5836] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </span>
          </Link>
        </div>

        <div className="editorial-container space-y-6">
          <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
            What Happens During a Typical Consultation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 border-y border-[var(--hairline-light-strong)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline-light)]">
            {patientJourneyStages.map((stage) => (
              <div
                key={stage.id}
                className="py-5 md:px-4 first:md:pl-0 last:md:pr-0 space-y-2"
              >
                <MonoTelemetry className="text-[#6B5836]">
                  STAGE {stage.step}
                </MonoTelemetry>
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

        <div className="bg-[#102523] py-14 border-y border-[var(--hairline-dark)]">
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
