import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { LegalPolicyContent } from '@/components/views/LegalPolicyContent';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy notice, minimal data collection principles, and data retention policy for Dr. Vishnu and Bellie Dental Clinic.',
  alternates: { canonical: '/privacy' },
};

const PRIVACY_SECTIONS = [
  {
    heading: {
      en: '1. Minimal Personal Data Collection',
      ta: '1. குறைந்தபட்சத் தனிப்பட்ட தரவு சேகரிப்பு',
    },
    body: {
      en: [
        'This website serves as an informational portfolio for Dr. Vishnu and Bellie Dental Clinic. We do not operate an electronic medical records portal online. When you submit an appointment callback inquiry, we collect only your name, contact phone number, optional email address, optional preferred date and session window, and explicit contact consent.',
        'Visitors are instructed never to submit national identification numbers (such as Aadhaar), detailed medical histories, diagnostic scan files, or intraoral photographs through website forms.',
      ],
      ta: [
        'இந்த இணையதளம் மருத்துவர் விஷ்ணு மற்றும் பெல்லி டென்டல் கிளினிக்கின் தகவல் வழிகாட்டியாக மட்டுமே செயல்படுகிறது. நேர முன்பதிவு அழைப்பு கோரும்போது உங்கள் பெயர், தொலைபேசி எண், விருப்ப மின்னஞ்சல், ஆலோசனை நேரம் மற்றும் தொடர்பு சம்மதம் ஆகியவை மட்டுமே பெறப்படுகின்றன.',
        'ஆதார் எண், விரிவான மருத்துவ வரலாறு, ஸ்கேன் கோப்புகள் அல்லது புகைப்படங்களை இணையதள படிவங்கள் மூலம் அனுப்ப வேண்டாம்.',
      ],
    },
  },
  {
    heading: {
      en: '2. Security & Zero-PII Server Logging',
      ta: '2. பாதுகாப்பு & தனிப்பட்ட தரவுப் பதிவுத் தடுப்பு',
    },
    body: {
      en: [
        'Appointment inquiry payloads are validated on both client and server and are never written to application error logs or analytics events. Rate limiting uses salted one-way cryptographic hashes rather than storing raw visitor IP addresses persistently.',
      ],
      ta: [
        'சந்திப்பு கோரிக்கைத் தரவுகள் கிளையண்ட் மற்றும் சர்வர் மட்டங்களில் சரிபார்க்கப்படுகின்றன; தனிப்பட்ட விவரங்கள் பிழைப் பதிவுகளில் (logs) சேமிக்கப்படுவதில்லை.',
      ],
    },
  },
  {
    heading: {
      en: '3. Third-Party Embeds & Map Loading',
      ta: '3. மூன்றாம் தரப்பு இணைப்புகள் & வரைபடம்',
    },
    body: {
      en: [
        'Fonts are self-hosted at build time so browsing does not send visitor requests to Google font servers. Interactive maps use a click-to-load pattern so third-party map tiles do not load until you explicitly request the map.',
      ],
      ta: [
        'எழுத்துருக்கள் இணையதளத்திற்குள்ளேயே சேமிக்கப்பட்டுள்ளதால் வெளிப்புற எழுத்துரு சர்வர்களுக்குத் தகவல் செல்லாது. வரைபடம் நீங்கள் கிளிக் செய்யும்போது மட்டுமே ஏற்றப்படும்.',
      ],
    },
  },
  {
    heading: {
      en: '4. Data Retention & Patient Rights',
      ta: '4. தரவுப் பாதுகாப்பு காலம் & உரிமைகள்',
    },
    body: {
      en: [
        'Consultation inquiry records are retained solely for scheduling coordination (subject to a 90-day inquiry retention ceiling under applicable Indian data-protection standards). Patients and visitors may request review, correction, or erasure of submitted inquiry details through Bellie Dental Clinic reception at 28, Cowley Brown Road, R.S. Puram, Coimbatore, or via published clinic contact channels.',
      ],
      ta: [
        'ஆலோசனைக் கோரிக்கைத் தரவுகள் நேர ஒருங்கிணைப்பிற்காக மட்டுமே (அதிகபட்சம் 90 நாட்கள் வரை) பராமரிக்கப்படும். கோவை ஆர்.எஸ். புரம் 28 கௌலி பிரவுன் ரோட்டில் உள்ள கிளினிக் வரவேற்பறை மூலம் தரவுகளைத் திருத்தவோ நீக்கவோ கோரலாம்.',
      ],
    },
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ]}
        eyebrow="Data Protection & Governance"
        tamilEyebrow="தரவுப் பாதுகாப்பு & தனியுரிமை"
        title="Privacy Policy"
        tamilTitle="தனியுரிமைக் கொள்கை"
        lead="How personal information is minimized, handled, and protected across this medical portfolio website."
        tamilLead="இந்த மருத்துவ இணையதளத்தில் தனிப்பட்ட தகவல்கள் எவ்வாறு குறைந்தபட்ச அளவில் பாதுகாப்பாகக் கையாளப்படுகின்றன."
      />

      <LegalPolicyContent sections={PRIVACY_SECTIONS} />
    </>
  );
}
