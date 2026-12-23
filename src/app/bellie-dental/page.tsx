import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { bellieDentalHistory } from '@/content/clinic/bellie-dental';
import { getPublicClinicProfile } from '@/lib/governance';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';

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
        tamilEyebrow="1960-களில் நிறுவப்பட்டது · ஆர்.எஸ். புரம், கோவை"
        title="Bellie Dental Clinic"
        tamilTitle="பெல்லி டென்டல் கிளினிக்"
        lead="More than five decades of continuity in dental care—founded by Dr. Capt. R. Bellie and carried forward by Dr. Vishnu with contemporary diagnostic and sterilization standards."
        tamilLead="டாக்டர் கேப்டன் ஆர். பெல்லி அவர்களால் 1960-களில் நிறுவப்பட்டு, ஐந்து தசாப்தங்களுக்கும் மேலாக கோவையில் தொடரும் நம்பிக்கையான பல் மருத்துவ சேவை."
        folioCode="CLINIC · EST. LATE 1960S"
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-[17px] leading-relaxed text-[#202523] prose-measure">
              <MonoTelemetry className="text-[#6B5836]">
                FIVE DECADES IN COIMBATORE
              </MonoTelemetry>
              <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                An Enduring Coimbatore Institution
              </h2>
              {bellieDentalHistory.overviewParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <aside className="lg:col-span-5 border border-[var(--hairline-light-strong)] bg-[#FAF8F3] rounded-[2px] p-6 md:p-8 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--hairline-light)] pb-3">
                <h3 className="font-serif text-2xl text-[#123D3A] font-medium">
                  Institutional Record
                </h3>
                <MonoTelemetry className="text-[#6B5836]">HERITAGE</MonoTelemetry>
              </div>
              <dl className="space-y-4 text-sm">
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
                    {clinic.establishedEra} ({clinic.heritageSpan})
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
                className="editorial-link text-sm font-semibold text-[#123D3A]"
              >
                Check photography &amp; archive status
              </Link>
            </div>

            <div className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
              {bellieDentalHistory.facilityZones.map((zone, idx) => (
                <article
                  key={zone.id}
                  className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center"
                >
                  <div className="md:col-span-7 space-y-2.5">
                    <div className="flex items-center gap-3">
                      <MonoTelemetry className="text-[#6B5836]">
                        0{idx + 1}
                      </MonoTelemetry>
                      <p className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
                        {zone.subtitle}
                      </p>
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl text-[#123D3A] font-medium">
                      {zone.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#202523] prose-measure">
                      {zone.description}
                    </p>
                    <ul className="pt-2 space-y-1 text-sm text-[#4E5955]">
                      {zone.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-[#B49A70] shrink-0" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:col-span-5">
                    <AuthenticAssetPlaceholder
                      title={zone.title}
                      caption={zone.photoRequirement}
                      referenceCode={`ZONE 0${idx + 1}`}
                      aspectClass="min-h-[180px] sm:aspect-[16/9]"
                    />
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
