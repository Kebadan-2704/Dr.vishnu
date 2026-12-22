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
        title="Professional Journey"
        lead="From a multi-generational medical upbringing and consultant endodontic practice in Chennai to carrying forward Bellie Dental Clinic’s five-decade legacy in Coimbatore."
      />

      <HeritageTimelineSection milestones={doctor.timelineMilestones} />

      <section className="editorial-section bg-[#ECE8DD]/45">
        <div className="editorial-container max-w-3xl space-y-5">
          <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
            Documented Verification Policy for Career Dates
          </h2>
          <p className="text-base leading-relaxed text-[#202523]">
            Because publicly indexed third-party healthcare directories reflect conflicting undergraduate institution names and unverified graduation years, exact degree dates, council registration credentials, and historical clinic transition dates are intentionally kept out of public claims until documentary certificates are reviewed directly with Dr. Vishnu.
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
