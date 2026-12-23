import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { HeritageTimelineSection } from '@/components/sections/HeritageTimelineSection';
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

      <section className="editorial-section bg-[#ECE8DD]/45">
        <div className="editorial-container max-w-3xl space-y-5">
          <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
            Archival &amp; Academic Record Policy
          </h2>
          <p className="text-base leading-relaxed text-[#202523]">
            Clinical milestone summaries on this page reflect Dr. Vishnu’s verified career progression across Chennai and Coimbatore. Specific institutional degree dates, university registration identifiers, and archival transition records are added strictly from original official documents.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/bellie-dental"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold"
            >
              Explore Bellie Dental Clinic history
            </Link>
            <Link
              href="/appointment"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold"
            >
              Request an appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
