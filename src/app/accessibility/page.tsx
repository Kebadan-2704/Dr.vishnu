import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description:
    'WCAG 2.2 AA accessibility standards, elderly-friendly typography, reduced-motion handling, and 2D alternatives for 3D dental visualizations.',
  alternates: { canonical: '/accessibility' },
};

export default function AccessibilityPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Accessibility Statement', path: '/accessibility' },
        ]}
        eyebrow="WCAG 2.2 AA Commitment"
        title="Accessibility Statement"
        lead="Designed for clear readability, keyboard accessibility, and effortless navigation for patients of every age—including older visitors."
      />

      <section className="editorial-section">
        <div className="editorial-container max-w-3xl space-y-8 text-[17px] leading-relaxed text-[#202523]">
          <section className="space-y-3">
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
              Standards &amp; Inclusive Features
            </h2>
            <ul className="space-y-2.5 list-disc pl-5">
              <li>
                <strong>WCAG 2.2 AA Target:</strong> High-contrast ink combinations between Graphite/Surgical Teal and Porcelain Ivory, plus clear focus outlines across interactive controls.
              </li>
              <li>
                <strong>Elderly-Friendly Typography &amp; Controls:</strong> Fluid 17px–19px body sizing, generous line spacing, clean form error alerts, and minimum 44px touch targets.
              </li>
              <li>
                <strong>Keyboard &amp; Screen-Reader Navigation:</strong> Skip-to-content link, semantic landmark structure, accessible dialogs, and ARIA-labeled interactive tabs and accordions.
              </li>
              <li>
                <strong>2D &amp; Text Equivalents for 3D Experiences:</strong> Both the Tooth Anatomy Explorer and Dental Implant Explorer include full 2D annotated vector diagrams and equivalent explanatory text, automatically engaging when WebGL is unsupported or reduced motion is preferred.
              </li>
              <li>
                <strong>English &amp; Tamil Support:</strong> Built-in language switcher allowing Coimbatore patients and older family members to read key guidance in Tamil (<code>Noto Sans Tamil</code>).
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
              Feedback &amp; Support
            </h2>
            <p>
              If any page or interactive visualizer presents a barrier to reading, navigation, or submitting an appointment inquiry, visitors are welcome to share feedback in person with our reception team at 28, Cowley Brown Road, R.S. Puram, Coimbatore, or through our verified reception contact channels so we can assist immediately.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
