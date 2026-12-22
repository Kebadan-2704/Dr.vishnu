import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { FaqExplorer } from '@/components/sections/FaqExplorer';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions & Dental Glossary',
  description:
    'Search answers on appointments, CBCT imaging, root canal care, visit preparation, and plain-language dental terms in English and Tamil.',
  alternates: { canonical: '/faq' },
};

export default function FaqPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ]}
        eyebrow="Patient Information Assistant"
        title="Frequently Asked Questions"
        lead="Search curated answers about visiting Bellie Dental Clinic, diagnostic tools, and consultation preparation in English and Tamil."
      />

      <section className="editorial-section">
        <div className="editorial-container max-w-4xl">
          <FaqExplorer />
        </div>
      </section>
    </>
  );
}
