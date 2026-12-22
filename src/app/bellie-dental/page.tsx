import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { bellieDentalHistory } from '@/content/clinic/bellie-dental';
import { getPublicClinicProfile } from '@/lib/governance';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';

export const metadata: Metadata = {
  title: 'Bellie Dental Clinic — History & Facilities',
  description:
    'Discover Bellie Dental Clinic in R.S. Puram, Coimbatore—established in the late 1960s by Dr. Capt. R. Bellie and serving patients for over five decades.',
  alternates: { canonical: '/bellie-dental' },
};

export default function BellieDentalPage() {
  const clinic = getPublicClinicProfile();

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Bellie Dental Clinic', path: '/bellie-dental' },
        ]}
        eyebrow="Established Late 1960s · R.S. Puram, Coimbatore"
        title="Bellie Dental Clinic"
        lead="More than five decades of continuity in dental care—founded by Dr. Capt. R. Bellie and carried forward by Dr. Vishnu with contemporary diagnostic and sterilization standards."
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-[17px] leading-relaxed text-[#202523] prose-measure">
              <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                An Enduring Coimbatore Institution
              </h2>
              {bellieDentalHistory.overviewParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <aside className="lg:col-span-5 border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 md:p-8 space-y-4">
              <h3 className="font-serif text-2xl text-[#123D3A] font-medium">
                Institutional Record
              </h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
                    Founder
                  </dt>
                  <dd className="mt-0.5 text-[#202523] font-medium">
                    {clinic.founder ?? 'Dr. Capt. R. Bellie'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
                    Establishment
                  </dt>
                  <dd className="mt-0.5 text-[#202523]">
                    {clinic.establishedEra} ({clinic.heritageSpan}) — exact founding year awaiting archival sign-off
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
                    Address
                  </dt>
                  <dd className="mt-0.5 text-[#202523] leading-relaxed">
                    {clinic.address?.formatted}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--hairline-light)] pb-4">
              <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                Clinical Areas &amp; Atmosphere
              </h2>
              <Link
                href="/gallery"
                className="text-sm font-semibold text-[#123D3A] underline underline-offset-4"
              >
                Check photography &amp; virtual tour readiness
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bellieDentalHistory.facilityZones.map((zone, idx) => (
                <article
                  key={zone.id}
                  className={`border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 space-y-4 ${
                    idx === 0
                      ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12 gap-6 items-center space-y-0'
                      : ''
                  }`}
                >
                  <div className={idx === 0 ? 'md:col-span-6' : ''}>
                    <AuthenticAssetPlaceholder
                      title={zone.title}
                      caption={zone.photoRequirement}
                      referenceCode="CLINIC PHOTO PENDING"
                      aspectClass="aspect-[16/9]"
                    />
                  </div>
                  <div className={idx === 0 ? 'md:col-span-6' : ''}>
                    <p className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
                      {zone.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-[#123D3A] font-medium">
                      {zone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#202523]">
                      {zone.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
