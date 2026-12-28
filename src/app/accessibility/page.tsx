import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { LegalPolicyContent } from '@/components/views/LegalPolicyContent';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description:
    'WCAG 2.2 AA accessibility standards, elderly-friendly typography, reduced-motion handling, and 2D alternatives for 3D dental visualizations.',
  alternates: { canonical: '/accessibility' },
};

const ACCESSIBILITY_SECTIONS = [
  {
    heading: {
      en: 'Standards & Inclusive Features',
      ta: 'அணுகல்தன்மைத் தரநிலைகள் & சிறப்பம்சங்கள்',
    },
    body: {
      en: [
        'WCAG 2.2 AA Target: High-contrast ink pairings combining Sovereign Sapphire (#0D1E33), Charcoal Ink (#16202C), and accessible Brass Ink (#7A5B28) over Mineral Alabaster (#F8F8F6), Warm Travertine Silk (#EFECE5), and Pure Porcelain (#FFFFFF), alongside crisp focus outlines across interactive controls.',
        'Elderly-Friendly Typography & Controls: Fluid 16px–19px body sizing, generous line spacing, accessible inline form error alerts, and minimum 44px interactive touch targets across mobile and desktop screens.',
        'Keyboard & Screen-Reader Navigation: Skip-to-content link, semantic landmark structure, accessible dialogs, and ARIA-labeled interactive tabs and accordions.',
        '2D & Reduced-Motion Graphics Support: Interactive WebGL ambient effects automatically degrade cleanly to lightweight static SVG architecture whenever WebGL is unavailable or reduced motion is requested.',
        'English & Tamil Support: Built-in language switcher allowing Coimbatore patients and older family members to read guidance in Tamil (Noto Sans Tamil).',
      ],
      ta: [
        'WCAG 2.2 AA தரம்: Mineral Alabaster (#F8F8F6) மற்றும் Pure Porcelain (#FFFFFF) பின்னணியில் Sovereign Sapphire (#0D1E33) மற்றும் Charcoal Ink (#16202C) எழுத்து நிறங்களுடன் தெளிவான வாசிப்புத் திறன் மற்றும் விசைப்பலகை focus வளையங்கள் அமைக்கப்பட்டுள்ளன.',
        'மூத்த குடிமக்களுக்கு எளிய வடிவமைப்பு: பெரிய எழுத்துரு அளவுகள், தெளிவான வரி இடைவெளி மற்றும் குறைந்தபட்சம் 44px தொடு பொத்தான்கள் வழங்கப்பட்டுள்ளன.',
        'குறைந்த இயக்க அமைப்பு (reduced-motion) கொண்ட கருவிகளில் அனிமேஷன்கள் தானாகவே எளிமையான நிலையான வடிவத்திற்கு மாறும்.',
        'தமிழ் & ஆங்கில மொழி வசதி: கோவை நோயாளர்களும் பெரியவர்களும் எளிதில் படிக்க தமிழ் மற்றும் ஆங்கில மொழி மாற்றும் வசதி வழங்கப்பட்டுள்ளது.',
      ],
    },
  },
  {
    heading: {
      en: 'Feedback & Support',
      ta: 'கருத்து & உதவி',
    },
    body: {
      en: [
        'If any page or interactive visualizer presents a barrier to reading, navigation, or submitting an appointment inquiry, visitors are welcome to share feedback in person with our reception team at 28, Cowley Brown Road, R.S. Puram, Coimbatore, or through our published reception contact channels so we can assist immediately.',
      ],
      ta: [
        'இந்த இணையதளத்தைப் படிப்பதிலோ பயன்படுத்துவதிலோ ஏதேனும் சிரமம் ஏற்பட்டால், கோவை ஆர்.எஸ். புரம் 28 கௌலி பிரவுன் ரோட்டில் உள்ள பெல்லி டென்டல் கிளினிக் வரவேற்பறையில் நேரடியாகத் தெரிவிக்கலாம்; உடனடியாக உதவி செய்யப்படும்.',
      ],
    },
  },
] as const;

export default function AccessibilityPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Accessibility Statement', path: '/accessibility' },
        ]}
        eyebrow="WCAG 2.2 AA Commitment"
        tamilEyebrow="WCAG 2.2 AA அணுகல்தன்மை"
        title="Accessibility Statement"
        tamilTitle="அணுகல்தன்மை அறிக்கை"
        lead="Designed for clear readability, keyboard accessibility, and effortless navigation for patients of every age—including older visitors."
        tamilLead="மூத்த குடிமக்கள் உட்பட அனைத்து வயதினரும் எளிதில் படிக்கவும் பயன்படுத்தவும் ஏற்ற வகையில் உருவாக்கப்பட்டது."
      />

      <LegalPolicyContent sections={ACCESSIBILITY_SECTIONS} />
    </>
  );
}
