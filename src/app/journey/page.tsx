import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { HeritageTimelineSection } from '@/components/sections/HeritageTimelineSection';
import { JourneyPolicyContent } from '@/components/views/JourneyPolicyContent';
import { getPublicDoctorProfile } from '@/lib/governance';

export const metadata: Metadata = {
  title: 'Professional Journey',
  description:
    'Trace Dr. Vishnu’s clinical progression from family medical values and dental education in Chennai to Bellie Dental Clinic in Coimbatore.',
  alternates: { canonical: '/journey' },
};

export default function JourneyPage() {
  const doctor = getPublicDoctorProfile();

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Professional Journey', path: '/journey' },
        ]}
        eyebrow="Continuity & Experience"
        tamilEyebrow="தொழில்முறை வளர்ச்சி"
        title="Professional Journey"
        tamilTitle="தொழில்முறை பயணம்"
        lead="From a multi-generational medical upbringing and consultant endodontic practice in Chennai to carrying forward Bellie Dental Clinic’s five-decade legacy in Coimbatore."
        tamilLead="குடும்ப மருத்துவ அறம் மற்றும் சென்னையில் பெற்ற சிறப்பு அனுபவத்திலிருந்து கோவை பெல்லி டென்டல் கிளினிக்கின் பாரம்பரியத்தைத் தொடரும் பயணம்."
        folioCode="CHRONICLE · 08 MILESTONES"
      />

      <HeritageTimelineSection
        milestones={doctor.timelineMilestones}
        showSectionIndex={false}
      />

      <JourneyPolicyContent />
    </>
  );
}
