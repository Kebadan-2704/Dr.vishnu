import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';

export const metadata: Metadata = {
  title: 'Professional & Clinic Gallery',
  description:
    'Photographic archive and clinic showcase status for Dr. Vishnu and Bellie Dental Clinic in Coimbatore.',
  alternates: { canonical: '/gallery' },
};

const plannedGallerySlots = [
  {
    code: 'DR-VISHNU-01',
    title: 'Dr. Vishnu — Clinical & Editorial Portraits',
    caption:
      'High-resolution portraits taken at Bellie Dental Clinic. No stock photographs or generated portraits are ever substituted.',
  },
  {
    code: 'HERITAGE-1960S',
    title: 'Bellie Dental Clinic Archival Photographs',
    caption:
      'Historical clinic photographs and founder memorabilia documenting five decades in R.S. Puram, pending archival digitization.',
  },
  {
    code: 'CLINIC-SPACES',
    title: 'Reception, Operatory & Sterilization Spaces',
    caption:
      'Authentic interior photography and optional 360-degree panoramic views to be added once supplied by the clinic.',
  },
  {
    code: 'EQUIPMENT-SUITE',
    title: 'Digital Imaging & Scanner Installations',
    caption:
      'Real photographs of CBCT and intraoral scanning hardware installed at Bellie Dental Clinic.',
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
        title="Clinic & Heritage Gallery"
        lead="Committed strictly to real photography of Dr. Vishnu, his clinical workspace, and Bellie Dental Clinic’s archival history."
      />

      <section className="editorial-section">
        <div className="editorial-container space-y-8">
          <div className="border border-[var(--hairline-light-strong)] bg-[#ECE8DD]/70 rounded-[4px] p-5 text-sm text-[#202523]">
            <strong>Authenticity Policy:</strong> AI-generated clinical interiors, stock medical models, and unapproved patient or family photographs are intentionally excluded. Each frame below maps directly to real assets documented in <code>docs/asset-requirements.md</code>.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plannedGallerySlots.map((slot) => (
              <div key={slot.code} className="space-y-2">
                <AuthenticAssetPlaceholder
                  title={slot.title}
                  caption={slot.caption}
                  referenceCode={slot.code}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href="/contact"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold"
            >
              Clinic details &amp; directions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
