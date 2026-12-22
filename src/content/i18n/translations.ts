import type { SupportedLocale } from '@/types/governance';

export interface SiteDictionary {
  readonly heroDescriptor: string;
  readonly heroLine1: string;
  readonly heroLine2: string;
  readonly heroSupporting: string;
  readonly heroPrimaryCta: string;
  readonly heroSecondaryCta: string;
  readonly heroScrollPrompt: string;
  readonly skipToContent: string;
  readonly appointmentCta: string;
  readonly identityStrip: readonly { readonly label: string; readonly detail: string }[];
  readonly meetDoctorEyebrow: string;
  readonly meetDoctorHeadline: string;
  readonly meetDoctorBody1: string;
  readonly meetDoctorBody2: string;
  readonly meetDoctorBody3: string;
  readonly meetDoctorCta: string;
  readonly meetDoctorJourneyCta: string;
  readonly expertiseEyebrow: string;
  readonly expertiseHeadline: string;
  readonly expertiseViewAll: string;
  readonly anatomyEyebrow: string;
  readonly anatomyHeadline: string;
  readonly anatomyLead: string;
  readonly technologyEyebrow: string;
  readonly technologyHeadline: string;
  readonly technologyLead: string;
  readonly timelineEyebrow: string;
  readonly timelineHeadline: string;
  readonly philosophyEyebrow: string;
  readonly philosophyHeadline: string;
  readonly clinicEyebrow: string;
  readonly clinicHeadline: string;
  readonly clinicLead: string;
  readonly legacyEyebrow: string;
  readonly legacyHeadline: string;
  readonly journeyEyebrow: string;
  readonly journeyHeadline: string;
  readonly educationEyebrow: string;
  readonly educationHeadline: string;
  readonly contactEyebrow: string;
  readonly contactHeadline: string;
  readonly gratitudeEyebrow: string;
  readonly gratitudeBody: string;
  readonly appointmentNonConfirmNotice: string;
}

export const translations: Record<SupportedLocale, SiteDictionary> = {
  en: {
    heroDescriptor: 'Dental Surgeon · Bellie Dental Clinic, Coimbatore',
    heroLine1: 'A legacy of care.',
    heroLine2: 'A vision for tomorrow.',
    heroSupporting:
      'Dr. Vishnu brings together clinical experience, modern dental technology and a patient-centered philosophy, carrying forward the enduring values of Bellie Dental Clinic in Coimbatore.',
    heroPrimaryCta: 'Meet Dr. Vishnu',
    heroSecondaryCta: 'Appointment Enquiry',
    heroScrollPrompt: 'Scroll to explore practice & clinical journey',
    skipToContent: 'Skip to main content',
    appointmentCta: 'Appointment',
    identityStrip: [
      { label: 'Practice Focus', detail: 'Endodontics, restorative & tooth preservation' },
      { label: 'Clinical Heritage', detail: 'Bellie Dental Clinic, founded late 1960s' },
      { label: 'Prior Practice', detail: 'Early consultancy years in Chennai' },
      { label: 'Location', detail: 'R.S. Puram, Coimbatore, Tamil Nadu' },
      { label: 'Digital Workflow', detail: 'CBCT, intraoral scan & guided planning' },
    ],
    meetDoctorEyebrow: 'Meet Dr. Vishnu',
    meetDoctorHeadline: 'Beyond dentistry, a commitment to care.',
    meetDoctorBody1:
      'Dr. Vishnu’s approach to dental care grew out of two parallel traditions: disciplined academic training in tooth preservation and endodontics during his years in Chennai, and three generations of medical responsibility within his family.',
    meetDoctorBody2:
      'After serving as a visiting endodontic consultant across practices in Chennai, he established his practice in Coimbatore at Bellie Dental Clinic—carrying forward a clinical legacy initiated in the late 1960s while thoughtfully integrating contemporary diagnostic tools.',
    meetDoctorBody3:
      'Whether evaluating deep root anatomy or simply explaining an everyday restoration to an elderly patient, Dr. Vishnu prioritizes clear, unhurried dialogue so every person understands their options before deciding on care.',
    meetDoctorCta: 'Read full biography',
    meetDoctorJourneyCta: 'Explore career journey',
    expertiseEyebrow: 'Clinical Focus Areas',
    expertiseHeadline: 'Thoughtful dentistry centered on tooth preservation and precision.',
    expertiseViewAll: 'View all clinical areas',
    anatomyEyebrow: 'Interactive Patient Education',
    anatomyHeadline: 'Understanding tooth anatomy from enamel to root tip.',
    anatomyLead:
      'Rotate the model, inspect a longitudinal cross-section, or switch to the 2D anatomical schematic to understand why conservative preservation and endodontic care focus on specific internal structures.',
    technologyEyebrow: 'Digital Dentistry & Diagnostic Clarity',
    technologyHeadline: 'Technology in the service of care.',
    technologyLead:
      'Diagnostic imaging and digital tools support clinical judgment rather than replacing it. Tests such as CBCT imaging are recommended strictly when clinically indicated for your individual anatomy.',
    timelineEyebrow: 'Continuity Across Generations',
    timelineHeadline: 'From the late 1960s to modern digital care.',
    philosophyEyebrow: 'Philosophy of Care',
    philosophyHeadline: 'Perfection is a journey.',
    clinicEyebrow: 'Institutional Foundation · Founded Late 1960s',
    clinicHeadline: 'Bellie Dental Clinic, Coimbatore',
    clinicLead:
      'Established by Dr. Capt. R. Bellie in the late 1960s, the practice brings more than five decades of continuity in R.S. Puram to patients seeking calm, modern dental care.',
    legacyEyebrow: 'Three Generations of Medical Ethos',
    legacyHeadline: 'Generations of medical values.',
    journeyEyebrow: 'Informed Clinical Process',
    journeyHeadline: 'The patient journey, step by step.',
    educationEyebrow: 'Patient Education & Insights',
    educationHeadline: 'Clear explanations to support informed dental decisions.',
    contactEyebrow: 'Consultation & Location',
    contactHeadline: 'Visit Bellie Dental Clinic in R.S. Puram, Coimbatore.',
    gratitudeEyebrow: 'With Gratitude',
    gratitudeBody:
      'Every step forward has been made possible through the trust of our patients, the dedication of our team and the encouragement of friends and family. Their continued support inspires us to learn, improve and approach every day with renewed purpose.',
    appointmentNonConfirmNotice:
      'Submitting an appointment inquiry does not confirm an appointment. Clinic staff will reach out to coordinate confirmed consultation timings.',
  },
  ta: {
    heroDescriptor: 'பல் மருத்துவ அறுவை சிகிச்சை நிபுணர் · பெல்லி டென்டல் கிளினிக், கோவை',
    heroLine1: 'அக்கறையின் பாரம்பரியம்.',
    heroLine2: 'நாளைய மருத்துவப் பார்வை.',
    heroSupporting:
      'மருத்துவ அனுபவம், நவீன டிஜிட்டல் பல் மருத்துவத் தொழில்நுட்பம் மற்றும் நோயாளர் நலன் சார்ந்த அணுகுமுறையுடன் கோவை பெல்லி டென்டல் கிளினிக்கின் பாரம்பரியத்தை மருத்துவர் விஷ்ணு தொடர்ந்து முன்னெடுக்கிறார்.',
    heroPrimaryCta: 'மருத்துவர் விஷ்ணு பற்றி',
    heroSecondaryCta: 'நேர முன்பதிவு கோரிக்கை',
    heroScrollPrompt: 'மருத்துவ சேவை மற்றும் பயணத்தை அறிய கீழே செல்லவும்',
    skipToContent: 'முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்',
    appointmentCta: 'நேர முன்பதிவு',
    identityStrip: [
      { label: 'மருத்துவக் கவனம்', detail: 'வேர் சிகிச்சை மற்றும் பல் பாதுகாப்பு' },
      { label: 'கிளினிக் பாரம்பரியம்', detail: '1960-களின் பிற்பகுதியில் நிறுவப்பட்டது' },
      { label: 'முந்தைய அனுபவம்', detail: 'சென்னையில் ஆலோசனை மருத்துவ சேவை' },
      { label: 'அமைவிடம்', detail: 'ஆர்.எஸ். புரம், கோயம்புத்தூர்' },
      { label: 'டிஜிட்டல் சிகிச்சை', detail: 'CBCT, ஸ்கேனர் மற்றும் வழிகாட்டப்பட்ட திட்டமிடல்' },
    ],
    meetDoctorEyebrow: 'மருத்துவர் அறிமுகம்',
    meetDoctorHeadline: 'மருத்துவத்திற்கு அப்பாற்பட்ட அக்கறையின் உறுதி.',
    meetDoctorBody1:
      'சென்னையில் பல் பாதுகாப்பு மற்றும் வேர் சிகிச்சைத் துறைகளில் பெற்ற பயிற்சியும், மூன்று தலைமுறை குடும்ப மருத்துவ அறநெறிகளும் மருத்துவர் விஷ்ணுவின் மருத்துவ அணுகுமுறைக்கு அடித்தளமாக உள்ளன.',
    meetDoctorBody2:
      'சென்னையில் ஆலோசனை மருத்துவ சேவைக்குப் பிறகு, 1960-களின் பிற்பகுதியில் தொடங்கப்பட்ட கோவை பெல்லி டென்டல் கிளினிக்கின் பாரம்பரியத்தை நவீன டிஜிட்டல் கருவிகளுடன் தொடர்ந்து முன்னெடுத்து வருகிறார்.',
    meetDoctorBody3:
      'மூத்த குடிமக்கள் உட்பட ஒவ்வொரு நோயாளரும் தங்களது பல் நிலை மற்றும் சிகிச்சை முறைகளைத் தெளிவாகப் புரிந்துகொண்டு முடிவெடுக்க வேண்டும் என்பதே இவரது முதன்மை நோக்கம்.',
    meetDoctorCta: 'முழு வாழ்க்கைக் குறிப்பு',
    meetDoctorJourneyCta: 'தொழில்முறை பயணம்',
    expertiseEyebrow: 'மருத்துவக் கவனத் துறைகள்',
    expertiseHeadline: 'இயற்கைப் பற்களைப் பாதுகாக்கும் துல்லியமான பல் மருத்துவம்.',
    expertiseViewAll: 'அனைத்து துறைகளையும் காண்க',
    anatomyEyebrow: 'நோயாளர் கல்வி',
    anatomyHeadline: 'பல்லின் உட்புற அமைப்பை எளிமையாகப் புரிந்துகொள்ளுங்கள்.',
    anatomyLead:
      'எனாமல், டென்டின், பல்ப் மற்றும் வேர் அமைப்புகளை 3D அல்லது 2D வரைபடத்தில் தொட்டுப் பார்த்து, பல் பாதுகாப்பு சிகிச்சைகள் எவ்வாறு செயல்படுகின்றன என்பதை அறியலாம்.',
    technologyEyebrow: 'டிஜிட்டல் பல் மருத்துவம்',
    technologyHeadline: 'அக்கறைக்குத் துணைநிற்கும் தொழில்நுட்பம்.',
    technologyLead:
      'நவீன டிஜிட்டல் கருவிகள் மருத்துவரின் பரிசோதனைக்குத் துணைபுரிகின்றன. CBCT போன்ற 3D ஸ்கேன்கள் மருத்துவத் தேவை உள்ளவர்களுக்கு மட்டுமே பரிந்துரைக்கப்படும்.',
    timelineEyebrow: 'தலைமுறைத் தொடர்ச்சி',
    timelineHeadline: '1960-களில் தொடங்கி நவீன டிஜிட்டல் மருத்துவம் வரை.',
    philosophyEyebrow: 'சிகிச்சைத் தத்துவம்',
    philosophyHeadline: 'நிறைவை நோக்கிய தொடர் பயணம்.',
    clinicEyebrow: '1960-களில் நிறுவப்பட்ட பாரம்பரியம்',
    clinicHeadline: 'பெல்லி டென்டல் கிளினிக், கோயம்புத்தூர்',
    clinicLead:
      'டாக்டர் கேப்டன் ஆர். பெல்லி அவர்களால் நிறுவப்பட்ட இந்த மருத்துவமனை, ஐந்து தசாப்தங்களுக்கும் மேலாக ஆர்.எஸ். புரத்தில் நம்பிக்கையான பல் மருத்துவ சேவை வழங்கி வருகிறது.',
    legacyEyebrow: 'மூன்று தலைமுறை மருத்துவ மரபு',
    legacyHeadline: 'தலைமுறைகளாகத் தொடரும் மருத்துவ அறம்.',
    journeyEyebrow: 'நோயாளர் ஆலோசனை முறை',
    journeyHeadline: 'சிகிச்சைப் பயணம் — படிப்படியான விளக்கம்.',
    educationEyebrow: 'நோயாளர் விழிப்புணர்வு',
    educationHeadline: 'சரியான முடிவெடுக்க உதவும் எளிய மருத்துவக் கட்டுரைகள்.',
    contactEyebrow: 'தொடர்பு & அமைவிடம்',
    contactHeadline: 'ஆர்.எஸ். புரம், கோவையில் உள்ள பெல்லி டென்டல் கிளினிக்கை அணுகவும்.',
    gratitudeEyebrow: 'நன்றியுடன்',
    gratitudeBody:
      'எங்கள் நோயாளர்களின் நம்பிக்கை, மருத்துவக் குழுவினரின் அர்ப்பணிப்பு மற்றும் நண்பர்கள், குடும்பத்தினரின் ஊக்கமே ஒவ்வொரு முன்னேற்றத்திற்கும் அடித்தளம். அவர்களின் தொடர் ஆதரவே தினமும் கற்றுக்கொள்ளவும் மேம்படவும் எங்களுக்கு உந்துதலாக உள்ளது.',
    appointmentNonConfirmNotice:
      'நேர முன்பதிவு கோரிக்கை அனுப்புவது உடனடி முன்பதிவை உறுதி செய்யாது. கிளினிக் ஊழியர்கள் தொடர்பு கொண்டு நேரத்தை உறுதிப்படுத்துவார்கள்.',
  },
} as const;
