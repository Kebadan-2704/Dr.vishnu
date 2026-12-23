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
        tamilEyebrow="கிளினிக் அமைவிடம் & தொடர்பு"
        title="Contact Bellie Dental Clinic"
        tamilTitle="பெல்லி டென்டல் கிளினிக் தொடர்பு"
        lead="28, Cowley Brown Road, R.S. Puram, near Kumaran Hospital, Coimbatore, Tamil Nadu."
        tamilLead="28, கௌலி பிரவுன் ரோடு, ஆர்.எஸ். புரம், குமரன் மருத்துவமனை அருகில், கோயம்புத்தூர், தமிழ்நாடு."
        folioCode="R.S. PURAM · COIMBATORE"
      />

      <ContactConsultationSection
        showFullContactLink={false}
        showSectionIndex={false}
      />
    </>
  );
}
