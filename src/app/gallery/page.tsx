import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { GalleryContent } from '@/components/views/GalleryContent';

export const metadata: Metadata = {
  title: 'Clinic & Care Gallery | R.S. Puram',
  description:
    'Authentic photographs of Dr. Vishnu, patient consultation suites, loupe-assisted clinical precision, and the reception desk at Bellie Dental Clinic.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]}
        eyebrow="Authentic Clinic Photography"
        tamilEyebrow="கிளினிக் & மருத்துவப் புகைப்படங்கள்"
        title="Clinic & Care Gallery"
        tamilTitle="கிளினிக் & சிகிச்சைப் புகைப்படத் தொகுப்பு"
        lead="Genuine photographs of Dr. Vishnu, the reception desk, and clinical operatory suites at Bellie Dental Clinic in R.S. Puram, Coimbatore."
        tamilLead="கோவை ஆர்.எஸ். புரம் பெல்லி டென்டல் கிளினிக்கில் மருத்துவர் விஷ்ணு, வரவேற்பறை மற்றும் சிகிச்சை அறைகளின் உண்மையான புகைப்படங்கள்."
        folioCode="GALLERY · 10 PLATES"
        tamilFolioCode="தொகுப்பு · 10 படங்கள்"
      />

      <GalleryContent />
    </>
  );
}
