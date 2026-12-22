import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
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
        title="Family Medical Legacy"
        lead="Ethical clinical care rarely begins in isolation. Dr. Vishnu’s perspective on medical responsibility is rooted in the example set by his grandfather and father."
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-10">
          <div className="border border-[var(--hairline-light-strong)] bg-[#ECE8DD]/65 rounded-[4px] p-5 text-sm text-[#202523]">
            <strong>Governance Note:</strong> Only family relationships and names supplied by the client are published here. No unverified medical specialties, academic titles, or dates are assigned to family members, and family photographs will appear only upon signed consent.
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {doctor.familyLegacy.map((member) => (
              <article
                key={member.id}
                className="border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 md:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <AuthenticAssetPlaceholder
                    title={member.name}
                    caption={
                      member.permissionToPublishPortrait
                        ? 'Approved archival portrait'
                        : 'Archival portrait awaiting explicit family consent'
                    }
                    referenceCode={member.generationLabel.toUpperCase()}
                    aspectClass="aspect-[4/3]"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                      {member.generationLabel} · {member.relation}
                    </p>
                    <h2 className="mt-1 font-serif text-3xl text-[#123D3A] font-medium">
                      {member.name}
                    </h2>
                  </div>
                  <p className="text-base leading-relaxed text-[#202523]">
                    {member.summary}
                  </p>
                </div>

                <p className="pt-4 border-t border-[var(--hairline-light)] text-xs text-[#4E5955]">
                  Expanded biographical timeline awaiting family review.
                </p>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/about"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold"
            >
              Read Dr. Vishnu’s biography
            </Link>
            <Link
              href="/bellie-dental"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold"
            >
              Explore Bellie Dental Clinic
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
