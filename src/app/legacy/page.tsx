import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { getPublicDoctorProfile } from '@/lib/governance';

export const metadata: Metadata = {
  title: 'Family Medical Legacy',
  description:
    'Three generations of medical responsibility—honoring Dr. K. N. Sengottaiyan, Dr. K. S. Sridhar, and Dr. Vishnu’s commitment to ethical dental care.',
  alternates: { canonical: '/legacy' },
};

export default function LegacyPage() {
  const doctor = getPublicDoctorProfile();

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Family Legacy', path: '/legacy' },
        ]}
        eyebrow="Three Generations of Service"
        tamilEyebrow="மூன்று தலைமுறை மருத்துவ சேவை"
        title="Family Medical Legacy"
        tamilTitle="குடும்ப மருத்துவ மரபு"
        lead="Ethical clinical care rarely begins in isolation. Dr. Vishnu’s perspective on medical responsibility is rooted in the example set by his grandfather and father."
        tamilLead="தலைமுறைகளாகத் தொடரும் மருத்துவ அறநெறி — மருத்துவர் விஷ்ணுவின் தாத்தா மற்றும் தந்தையின் வழிகாட்டுதலில் உருவான சேவை மனப்பான்மை."
        folioCode="HERITAGE · 03 GENERATIONS"
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-10">
          <div className="border-l-2 border-[#B49A70] bg-[#FAF8F3] px-5 py-4 text-sm text-[#202523]">
            <strong>Heritage Record Policy:</strong> Only verified family relationships and generational ethos are presented here; personal family portraits are included solely upon formal family release.
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)] py-8">
            {doctor.familyLegacy.map((member, idx) => (
              <article
                key={member.id}
                className={`flex flex-col justify-between gap-5 ${
                  idx === 0
                    ? 'lg:pr-8'
                    : idx === 1
                    ? 'lg:px-8 border-t lg:border-t-0 pt-6 lg:pt-0 border-[var(--hairline-light)]'
                    : 'lg:pl-8 border-t lg:border-t-0 pt-6 lg:pt-0 border-[var(--hairline-light)]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                      {member.generationLabel} · {member.relation}
                    </p>
                    <MonoTelemetry className="text-[#4E5955]">
                      GEN 0{idx + 1}
                    </MonoTelemetry>
                  </div>

                  <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                    {member.name}
                  </h2>

                  <AuthenticAssetPlaceholder
                    title={member.name}
                    caption={
                      member.permissionToPublishPortrait
                        ? 'Approved family archival portrait'
                        : `${member.generationLabel} lineage record · Coimbatore`
                    }
                    referenceCode={`GEN 0${idx + 1}`}
                    footerLabel="Personal medical archive · Coimbatore"
                    aspectClass="min-h-[155px]"
                  />

                  <p className="text-base leading-relaxed text-[#202523]">
                    {member.summary}
                  </p>
                </div>

                <p className="pt-4 border-t border-[var(--hairline-light)] text-xs text-[#4E5955]">
                  Continuing ethical patient care across three generations.
                </p>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/about"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D]"
            >
              Read Dr. Vishnu’s biography
            </Link>
            <Link
              href="/bellie-dental"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#E1EAE6]"
            >
              Explore Bellie Dental Clinic
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
