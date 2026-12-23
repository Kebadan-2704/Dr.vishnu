import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';

export const metadata: Metadata = {
  title: 'Professional & Clinic Gallery',
  description:
    'Photographic archive and clinic showcase for Dr. Vishnu and Bellie Dental Clinic in Coimbatore.',
  alternates: { canonical: '/gallery' },
};

const plannedGallerySlots = [
  {
    code: 'PLATE 01',
    refId: 'Clinical Portraits',
    title: 'Dr. Vishnu — Clinical & Editorial Portraits',
    caption:
      'Authentic portraits photographed at Bellie Dental Clinic, curated directly without synthetic or stock substitutions.',
  },
  {
    code: 'PLATE 02',
    refId: 'Clinic Heritage',
    title: 'Bellie Dental Clinic Archival Photographs',
    caption:
      'Historical clinic records and founder memorabilia documenting more than five decades in R.S. Puram.',
  },
  {
    code: 'PLATE 03',
    refId: 'Patient Spaces',
    title: 'Reception, Operatory & Sterilization Spaces',
    caption:
      'Real interior documentation highlighting patient comfort seating, lighting, and clinical hygiene zones.',
  },
  {
    code: 'PLATE 04',
    refId: 'Diagnostic Suite',
    title: 'Digital Imaging & Scanner Installations',
    caption:
      'Authentic documentation of diagnostic imaging and intraoral optical scanning installations at the clinic.',
  },
] as const;

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]}
        eyebrow="Authentic Visual Archive"
        tamilEyebrow="நம்பகமான காட்சித் தொகுப்பு"
        title="Clinic & Heritage Gallery"
        tamilTitle="கிளினிக் & பாரம்பரிய புகைப்படத் தொகுப்பு"
        lead="Dedicated strictly to genuine photography of Dr. Vishnu, clinical workspaces, and Bellie Dental Clinic’s archival history."
        tamilLead="மருத்துவர் விஷ்ணு, சிகிச்சை அறைகள் மற்றும் பெல்லி டென்டல் கிளினிக்கின் உண்மையான புகைப்படத் தொகுப்பிற்கான பகுதி."
        folioCode="ARCHIVE · 04 PLATES"
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-10">
          <div className="border-l-2 border-[#B49A70] bg-[#FAF8F3] px-5 py-4 text-sm text-[#202523]">
            <strong>Photographic Authenticity Commitment:</strong> Bellie Dental Clinic publishes only genuine clinic, doctor, and archival photographs. Stock imagery and synthetic interior renders are never substituted as authentic practice records.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plannedGallerySlots.map((slot) => (
              <div key={slot.code} className="space-y-3 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-light)] pb-2">
                  <MonoTelemetry className="text-[#6B5836]">
                    {slot.code} · {slot.refId}
                  </MonoTelemetry>
                  <MonoTelemetry className="text-[#4E5955]">
                    IN PREPARATION
                  </MonoTelemetry>
                </div>
                <AuthenticAssetPlaceholder
                  title={slot.title}
                  caption={slot.caption}
                  referenceCode={slot.code}
                  aspectClass="min-h-[205px] sm:aspect-[16/10]"
                />
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/contact"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D]"
            >
              Clinic details &amp; directions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
