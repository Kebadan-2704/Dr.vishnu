import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/layout/PageIntro';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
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
        tamilEyebrow="தனிப்பட்ட மருத்துவ அறிமுகம்"
        title="About Dr. Vishnu"
        tamilTitle="மருத்துவர் விஷ்ணு பற்றி"
        lead="Dental Surgeon practicing at Bellie Dental Clinic, Coimbatore—dedicated to thoughtful evaluation, natural tooth preservation, and patient-centered care."
        tamilLead="கோவை பெல்லி டென்டல் கிளினிக்கில் பணியாற்றும் பல் அறுவை சிகிச்சை நிபுணர் — இயற்கைப் பல் பாதுகாப்பு மற்றும் நோயாளர் நலன் சார்ந்த சிகிச்சையில் அர்ப்பணிப்பு."
        folioCode="PORTFOLIO · BIOGRAPHY"
      />

      <section className="editorial-section">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Long-Form Editorial Biography — comes FIRST on mobile/tablet so prose is immediately visible */}
          <div className="order-1 lg:order-2 lg:col-span-8 space-y-10">
            <div className="divide-y divide-[var(--hairline-light-strong)] border-t border-[var(--hairline-light-strong)]">
              {drVishnuBiography.sections.map((section, idx) => (
                <article key={section.id} className="py-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <MonoTelemetry className="text-[#6B5836]">
                      0{idx + 1}
                    </MonoTelemetry>
                    <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                      {section.heading}
                    </h2>
                  </div>
                  <div className="space-y-4 text-[17px] leading-relaxed text-[#202523] prose-measure">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="border-t border-[var(--hairline-light-strong)] pt-8 space-y-6">
              <div className="space-y-1">
                <MonoTelemetry className="text-[#6B5836]">
                  CORE CLINICAL ETHOS
                </MonoTelemetry>
                <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
                  Five Core Principles of Care
                </h2>
              </div>
              <ul className="divide-y divide-[var(--hairline-light)] border-y border-[var(--hairline-light)] text-sm text-[#202523]">
                {fivePhilosophyPrinciples.map((item) => (
                  <li key={item.step} className="py-4 flex gap-4 items-baseline">
                    <MonoTelemetry className="text-[#6B5836] shrink-0">
                      {item.step}
                    </MonoTelemetry>
                    <span>
                      <strong className="text-[#123D3A] font-serif text-lg mr-2">
                        {item.title}
                      </strong>
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/journey"
                  className="min-h-[44px] px-5 py-2.5 inline-flex items-center gap-2 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D]"
                >
                  <span>View professional timeline</span>
                  <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
                </Link>
                <Link
                  href="/legacy"
                  className="min-h-[44px] px-5 py-2.5 inline-flex items-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#E1EAE6]"
                >
                  Read family medical legacy
                </Link>
              </div>
            </div>
          </div>

          {/* Left Sticky Profile Governance Summary & Compact Archival Folio Plate */}
          <aside className="order-2 lg:order-1 lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="border border-[var(--hairline-light-strong)] bg-[#FAF8F3] rounded-[2px] p-6 space-y-5">
              <div className="border-b border-[var(--hairline-light)] pb-3 flex items-center justify-between">
                <h2 className="font-serif text-2xl text-[#123D3A] font-medium">
                  Verified Profile Summary
                </h2>
                <MonoTelemetry className="text-[#6B5836]">PUBLIC</MonoTelemetry>
              </div>
              <dl className="space-y-4 text-sm">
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
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {doctor.clinicalFocusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 text-xs rounded-[2px] bg-white border border-[var(--hairline-light)] text-[#123D3A]"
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

            {doctor.portraitSrc ? (
              <div className="overflow-hidden rounded-[2px] border border-[var(--hairline-light-strong)] aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={doctor.portraitSrc}
                  alt="Dr. Vishnu portrait"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <AuthenticAssetPlaceholder
                title="Dr. Vishnu — Editorial Portrait"
                caption="High-resolution authentic clinic photography will appear here once supplied."
                referenceCode="PORTRAIT PLATE"
                aspectClass="aspect-[16/10]"
              />
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
