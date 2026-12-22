import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { ContactConsultationSection } from '@/components/sections/ContactConsultationSection';

export const metadata: Metadata = {
  title: 'Contact & Directions',
  description:
    'Address, directions, and verified contact channels for Dr. Vishnu at Bellie Dental Clinic, 28 Cowley Brown Road, R.S. Puram, Coimbatore.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
        eyebrow="Location & Reception"
        title="Contact Bellie Dental Clinic"
        lead="28, Cowley Brown Road, R.S. Puram, near Kumaran Hospital, Coimbatore, Tamil Nadu."
      />

      <ContactConsultationSection showFullContactLink={false} />
    </>
  );
}
