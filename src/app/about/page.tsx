import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
import {
  drVishnuBiography,
  fivePhilosophyPrinciples,
} from '@/content/biography/dr-vishnu';
import { getPublicDoctorProfile } from '@/lib/governance';

export const metadata: Metadata = {
  title: 'About Dr. Vishnu',
  description:
    'Learn about Dr. Vishnu, Dental Surgeon at Bellie Dental Clinic in R.S. Puram, Coimbatore—his clinical background, focus on tooth preservation, and patient care ethos.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const doctor = getPublicDoctorProfile();

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Dr. Vishnu', path: '/about' },
        ]}
        eyebrow="Personal Medical Portfolio"
        title="About Dr. Vishnu"
        lead="Dental Surgeon practicing at Bellie Dental Clinic, Coimbatore—dedicated to thoughtful evaluation, natural tooth preservation, and patient-centered care."
      />

      <section className="editorial-section">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Portrait & Fact Governance Card */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {doctor.portraitSrc ? (
              <div className="overflow-hidden rounded-[4px] border border-[var(--hairline-light-strong)] aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={doctor.portraitSrc}
                  alt="Dr. Vishnu portrait"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <AuthenticAssetPlaceholder
                title="Dr. Vishnu"
                caption="High-resolution professional portrait pending authentic studio photography."
                referenceCode="PORTRAIT PENDING"
              />
            )}

            <div className="border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 space-y-4">
              <h2 className="font-serif text-2xl text-[#123D3A] font-medium">
                Verified Profile Summary
              </h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
                    Name &amp; Role
                  </dt>
                  <dd className="mt-0.5 text-[#202523] font-medium">
                    {doctor.workingName} · {doctor.profession}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
                    Clinical Association
                  </dt>
                  <dd className="mt-0.5 text-[#202523]">
                    Bellie Dental Clinic, R.S. Puram, Coimbatore
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
                    Areas of Clinical Interest
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {doctor.clinicalFocusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 text-xs rounded-[2px] bg-[#F5F3ED] border border-[var(--hairline-light)] text-[#123D3A]"
                      >
                        {area}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              <p className="pt-3 border-t border-[var(--hairline-light)] text-xs text-[#4E5955] leading-relaxed">
                {drVishnuBiography.editorialDisclaimer}
              </p>
            </div>
          </aside>

          {/* Right Long-Form Editorial Biography */}
          <div className="lg:col-span-8 space-y-10">
            {drVishnuBiography.sections.map((section) => (
              <article
                key={section.id}
                className="border-b border-[var(--hairline-light)] pb-8 space-y-4"
              >
                <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                  {section.heading}
                </h2>
                <div className="space-y-4 text-[17px] leading-relaxed text-[#202523] prose-measure">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            ))}

            <div className="bg-white border border-[var(--hairline-light-strong)] rounded-[4px] p-6 md:p-8 space-y-4">
              <h2 className="font-serif text-2xl text-[#123D3A] font-medium">
                Five Core Principles of Care
              </h2>
              <ul className="space-y-3 text-sm text-[#202523]">
                {fivePhilosophyPrinciples.map((item) => (
                  <li key={item.step} className="flex gap-3">
                    <span className="font-serif font-semibold text-[#6B5836]">
                      {item.step}
                    </span>
                    <span>
                      <strong className="text-[#123D3A]">{item.title}</strong>{' '}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href="/journey"
                  className="min-h-[44px] px-5 py-2.5 inline-flex items-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold"
                >
                  View professional timeline
                </Link>
                <Link
                  href="/legacy"
                  className="min-h-[44px] px-5 py-2.5 inline-flex items-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold"
                >
                  Read family medical legacy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
