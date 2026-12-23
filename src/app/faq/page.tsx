import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { FaqExplorer } from '@/components/sections/FaqExplorer';
import { FaqConsultationSidebarNote } from '@/components/sections/FaqConsultationSidebarNote';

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
        tamilEyebrow="நோயாளர் தகவல் வழிகாட்டி"
        title="Frequently Asked Questions"
        tamilTitle="அடிக்கடி கேட்கப்படும் கேள்விகள்"
        lead="Search curated answers about visiting Bellie Dental Clinic, diagnostic tools, and consultation preparation in English and Tamil."
        tamilLead="பெல்லி டென்டல் கிளினிக் வருகை, பரிசோதனைக் கருவிகள் மற்றும் ஆலோசனைத் தயாரிப்பு குறித்த கேள்விகளும் தமிழ் & ஆங்கில விளக்கங்களும்."
        folioCode="FAQ · ENGLISH / தமிழ்"
      />

      <section className="editorial-section">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-9">
            <FaqExplorer />
          </div>
          <aside className="lg:col-span-3 space-y-4 lg:sticky lg:top-28 self-start border-t lg:border-t-0 lg:border-l border-[var(--hairline-light)] pt-6 lg:pt-0 lg:pl-8">
            <FaqConsultationSidebarNote />
          </aside>
        </div>
      </section>
    </>
  );
}
