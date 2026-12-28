import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { LegalPolicyContent } from '@/components/views/LegalPolicyContent';

export const metadata: Metadata = {
  title: 'Medical Disclaimer',
  description:
    'Medical education disclaimer clarifying that website materials and interactive 3D models do not provide diagnosis or replace in-person dental care.',
  alternates: { canonical: '/medical-disclaimer' },
};

const DISCLAIMER_SECTIONS = [
  {
    heading: {
      en: 'Educational Purpose Only — No Online Diagnosis',
      ta: 'பொதுவான கல்வி நோக்கத்திற்கு மட்டுமே — நேரடி மருத்துவ ஆலோசனையல்ல',
    },
    body: {
      en: [
        'Information presented across this website regarding root canal treatment, conservative dentistry, restorative care, dental implants, CBCT imaging, intraoral scanning, and sterilization protocols does not constitute medical advice, clinical diagnosis, or a treatment recommendation for any specific individual.',
      ],
      ta: [
        'வேர் சிகிச்சை, பல் பாதுகாப்பு, சீரமைப்பு மருத்துவம், இம்பிளான்ட், CBCT ஸ்கேன் மற்றும் கிருமி நீக்கம் குறித்து இந்த இணையதளத்தில் உள்ள தகவல்கள் அனைத்தும் நோயாளரின் பொதுவான புரிதலுக்காக மட்டுமே; தனிப்பட்ட மருத்துவ ஆலோசனையோ நோயறிதலோ அல்ல.',
      ],
    },
  },
  {
    heading: {
      en: 'Individual Clinical Assessment Required',
      ta: 'தனிப்பட்ட நேரடிப் பரிசோதனை அவசியம்',
    },
    body: {
      en: [
        'Every patient’s tooth structure, medical history, bone anatomy, and symptom profile are unique. Determining whether root canal preservation, restorative repair, implant therapy, or 3D imaging is appropriate requires an in-person examination by a qualified dental surgeon.',
      ],
      ta: [
        'ஒவ்வொரு நபரின் பல் அமைப்பு, எலும்பு நிலை மற்றும் மருத்துவ வரலாறு வேறுபடும். வேர் சிகிச்சை, சீரமைப்பு அல்லது 3D பரிசோதனை எது பொருத்தமானது என்பதைத் தகுதியான பல் மருத்துவரின் நேரடிப் பரிசோதனை மூலமே தீர்மானிக்க முடியும்.',
      ],
    },
  },
  {
    heading: {
      en: 'No Guaranteed Outcomes & Urgent Care',
      ta: 'அவசர மருத்துவ உதவி & சிகிச்சை விளைவுகள்',
    },
    body: {
      en: [
        'Biological healing depends on multiple individual health and maintenance factors; therefore, no website page or interactive model implies guaranteed clinical outcomes or zero clinical risk. If you experience severe facial swelling, uncontrolled bleeding, or acute dental trauma, seek immediate in-person emergency dental or hospital attention rather than waiting for an online callback form.',
      ],
      ta: [
        'குணமடைதல் தனிநபரின் உடல்நிலையைப் பொறுத்து மாறுபடும். கடுமையான முக வீக்கம், கட்டுப்படுத்த முடியாத இரத்தப்போக்கு அல்லது விபத்து ஏற்பட்டால் இணையதள அழைப்பிற்காகக் காத்திருக்காமல் உடனடியாக நேரடி அவசர மருத்துவ உதவியை நாடவும்.',
      ],
    },
  },
] as const;

export default function MedicalDisclaimerPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Medical Disclaimer', path: '/medical-disclaimer' },
        ]}
        eyebrow="Clinical Ethics & Scope"
        tamilEyebrow="மருத்துவ நெறிமுறை & வரம்பு"
        title="Medical Disclaimer"
        tamilTitle="மருத்துவ பொறுப்புத் துறப்பு"
        lead="All written guides, anatomical illustrations, and interactive visualizations on this site are provided solely for general patient education."
        tamilLead="இணையதளத்தில் உள்ள கட்டுரைகள் மற்றும் 3D/2D மாதிரிகள் அனைத்தும் நோயாளரின் பொதுவான கல்வி புரிதலுக்காக மட்டுமே வழங்கப்படுகின்றன."
      />

      <LegalPolicyContent sections={DISCLAIMER_SECTIONS} />
    </>
  );
}
