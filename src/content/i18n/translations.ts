import type { SupportedLocale } from '@/types/governance';

export interface SiteDictionary {
  readonly heroDescriptor: string;
  readonly heroCoordinate: string;
  readonly heroLine1: string;
  readonly heroLine2: string;
  readonly heroSupporting: string;
  readonly heroPrimaryCta: string;
  readonly heroSecondaryCta: string;
  readonly heroCallCta: string;
  readonly heroDirectionsCta: string;
  readonly heroPortraitCaptionTitle: string;
  readonly heroPortraitCaptionSub: string;
  readonly skipToContent: string;
  readonly appointmentCta: string;
  readonly identityStrip: readonly { readonly label: string; readonly detail: string }[];
  readonly meetDoctorEyebrow: string;
  readonly meetDoctorHeadline: string;
  readonly meetDoctorBody1: string;
  readonly meetDoctorBody2: string;
  readonly meetDoctorQuoteCaption: string;
  readonly meetDoctorHeritageSummary: string;
  readonly meetDoctorCta: string;
  readonly meetDoctorJourneyCta: string;
  readonly expertiseEyebrow: string;
  readonly expertiseHeadline: string;
  readonly expertiseViewAll: string;
  readonly expertiseExploreCta: string;
  readonly expertiseInteractiveLink: string;
  readonly expertisePhotoCaption: string;
  readonly clinicEyebrow: string;
  readonly clinicHeadline: string;
  readonly clinicLead: string;
  readonly clinicExploreCta: string;
  readonly clinicGalleryCta: string;
  readonly clinicHighlights: readonly string[];
  readonly homeFaqEyebrow: string;
  readonly homeFaqHeadline: string;
  readonly homeFaqAllCta: string;
  readonly homeFaqInsightsCta: string;
  readonly contactEyebrow: string;
  readonly contactHeadline: string;
  readonly contactAppointmentCta: string;
  readonly contactFullCta: string;
  readonly contactAddressTitle: string;
  readonly contactHoursTitle: string;
  readonly contactHoursPending: string;
  readonly contactReceptionTitle: string;
  readonly contactReceptionPending: string;
  readonly footerPortfolioHeading: string;
  readonly footerClinicalHeading: string;
  readonly footerComplianceHeading: string;
  readonly footerLegalNote: string;
  readonly appointmentNonConfirmNotice: string;
  readonly mobileDirectionsLabel: string;
  readonly anatomyEyebrow: string;
  readonly anatomyHeadline: string;
  readonly anatomyLead: string;
  readonly technologyEyebrow: string;
  readonly technologyHeadline: string;
  readonly technologyLead: string;
  readonly technologyGuideLink: string;
  readonly technologyTabCbct: string;
  readonly technologyTabScan: string;
  readonly technologyFootnote: string;
  readonly timelineEyebrow: string;
  readonly timelineHeadline: string;
  readonly timelineSubtitle: string;
  readonly timelineDateNote: string;
  readonly philosophyEyebrow: string;
  readonly philosophyHeadline: string;
  readonly philosophyNote: string;
  readonly legacyEyebrow: string;
  readonly legacyHeadline: string;
  readonly legacyCta: string;
  readonly legacyPortraitPublished: string;
  readonly legacyPortraitCurated: string;
  readonly journeyEyebrow: string;
  readonly journeyHeadline: string;
  readonly journeyNote: string;
  readonly journeyStagePrefix: string;
  readonly journeyPatientRoleHeading: string;
  readonly educationEyebrow: string;
  readonly educationHeadline: string;
  readonly educationResourcesCta: string;
  readonly educationAllCta: string;
  readonly educationReadCta: string;
  readonly educationLeadFooter: string;
  readonly gratitudeEyebrow: string;
  readonly gratitudeBody: string;
  readonly gratitudeAttribution: string;
}

export const translations: Record<SupportedLocale, SiteDictionary> = {
  en: {
    heroDescriptor: 'Bellie Dental Clinic · R.S. Puram, Coimbatore',
    heroCoordinate: 'R.S. PURAM · COIMBATORE · EST. LATE 1960S',
    heroLine1: 'A legacy of care.',
    heroLine2: 'A vision for tomorrow.',
    heroSupporting:
      'Dr. Vishnu combines endodontic expertise, conservative tooth preservation, and calm communication at Bellie Dental Clinic on Cowley Brown Road, R.S. Puram.',
    heroPrimaryCta: 'Meet Dr. Vishnu',
    heroSecondaryCta: 'Book / Request Callback',
    heroCallCta: 'Call Clinic',
    heroDirectionsCta: 'Directions (Near Kumaran Hospital)',
    heroPortraitCaptionTitle: 'Dr. Vishnu',
    heroPortraitCaptionSub: 'Dental Surgeon · Bellie Dental Clinic, Coimbatore',
    skipToContent: 'Skip to main content',
    appointmentCta: 'Book Visit',
    identityStrip: [
      { label: 'Core Care', detail: 'Root canal therapy & natural tooth saving' },
      { label: 'Location', detail: '28 Cowley Brown Rd, R.S. Puram, Coimbatore' },
      { label: 'Heritage', detail: 'Bellie Dental Clinic, founded late 1960s' },
      { label: 'Languages', detail: 'Clear consultations in English & தமிழ்' },
    ],
    meetDoctorEyebrow: 'Meet Dr. Vishnu & Clinic Heritage',
    meetDoctorHeadline: 'Calm, personal care across generations in Coimbatore.',
    meetDoctorBody1:
      'After postgraduate clinical training in tooth preservation and visiting endodontic practice across Chennai, Dr. Vishnu brought his focus to Bellie Dental Clinic in R.S. Puram—continuing a trusted neighborhood practice founded in the late 1960s by Dr. Capt. R. Bellie.',
    meetDoctorBody2:
      'Raised as the third generation in a family of physicians (grandson of Dr. K. N. Sengottaiyan and son of Dr. K. S. Sridhar), Dr. Vishnu listens patiently first and explains every treatment choice clearly before care begins.',
    meetDoctorQuoteCaption: 'Perfection is a journey — Bellie Dental Clinic ethos',
    meetDoctorHeritageSummary:
      'Three generations of medical responsibility paired with magnification loupes and selective digital diagnostics.',
    meetDoctorCta: 'About Dr. Vishnu',
    meetDoctorJourneyCta: 'Career & family legacy',
    expertiseEyebrow: 'Dental Treatments & Care',
    expertiseHeadline: 'Focused dentistry centered on saving natural teeth.',
    expertiseViewAll: 'All treatments',
    expertiseExploreCta: 'Learn more',
    expertiseInteractiveLink: 'Explore clinic equipment & sterilization standards',
    expertisePhotoCaption:
      'Loupe magnification & coaxial illumination during precision care at Bellie Dental Clinic.',
    clinicEyebrow: 'Inside Bellie Dental Clinic',
    clinicHeadline: 'Welcoming spaces built for comfort in R.S. Puram.',
    clinicLead:
      'Over five decades of steady ethical dental care near Kumaran Hospital—designed to put anxious and senior patients at ease.',
    clinicExploreCta: 'Clinic history & rooms',
    clinicGalleryCta: 'View clinic gallery',
    clinicHighlights: [
      'Calm reception welcome & transparent billing explanations',
      'Private wood-trimmed operatory suites with focused illumination',
      'Selective CBCT & optical intraoral scanning when clinically helpful',
      'Strict autoclave sterilization & single-use barrier hygiene',
    ],
    homeFaqEyebrow: 'Patient Questions · Coimbatore',
    homeFaqHeadline: 'Helpful answers before your visit.',
    homeFaqAllCta: 'All clinic FAQs',
    homeFaqInsightsCta: 'Clinic rooms & history',
    contactEyebrow: 'Visit & Call',
    contactHeadline: 'Book a visit in R.S. Puram, Coimbatore.',
    contactAppointmentCta: 'Request consultation callback',
    contactFullCta: 'View contact details',
    contactAddressTitle: 'Clinic Address',
    contactHoursTitle: 'Consultation Hours',
    contactHoursPending:
      'Request an appointment callback and our front desk will coordinate the next convenient morning or evening slot.',
    contactReceptionTitle: 'Reception & Callback',
    contactReceptionPending:
      'Submit a quick callback request online for prompt scheduling assistance from Bellie Dental Clinic reception.',
    footerPortfolioHeading: 'Dr. Vishnu',
    footerClinicalHeading: 'Clinic & Visits',
    footerComplianceHeading: 'Information',
    footerLegalNote:
      'Educational information does not replace an individualized clinical evaluation.',
    appointmentNonConfirmNotice:
      'Submitting an inquiry requests a callback — clinic reception confirms your exact consultation time directly.',
    mobileDirectionsLabel: 'Directions',
    anatomyEyebrow: 'Bellie Dental Clinic · Clinical Infrastructure',
    anatomyHeadline: 'Modern diagnostic clarity paired with strict sterilization.',
    anatomyLead:
      'Every piece of technology in our R.S. Puram clinic supports accurate treatment and gentle care—selected strictly by clinical necessity alongside disciplined autoclave hygiene.',
    technologyEyebrow: 'Clinic Equipment & Standards',
    technologyHeadline: 'Equipment in the service of patient care.',
    technologyLead:
      'Diagnostic imaging and digital tools support clinical judgment rather than replacing it. Tests such as CBCT imaging are recommended strictly when clinically indicated.',
    technologyGuideLink: 'Explore clinic equipment & sterilization',
    technologyTabCbct: '3D CBCT Plane Diagram',
    technologyTabScan: 'Intraoral Scan Experience',
    technologyFootnote:
      'Diagnostic illustrations support patient comprehension alongside direct clinical evaluation.',
    timelineEyebrow: 'Continuity Across Generations',
    timelineHeadline: 'From the late 1960s to modern digital care.',
    timelineSubtitle:
      'A milestone chronicle reflecting generational medical values, clinical training, and Bellie Dental Clinic’s ongoing evolution in Coimbatore.',
    timelineDateNote:
      'Historical milestone periods reflect documented practice records prepared alongside Dr. Vishnu.',
    philosophyEyebrow: 'Philosophy of Care',
    philosophyHeadline: 'Perfection is a journey.',
    philosophyNote:
      'Five guiding principles shaping calm consultation, honest communication, and clinical discipline.',
    legacyEyebrow: 'Three Generations of Medical Ethos',
    legacyHeadline: 'Generations of medical values.',
    legacyCta: 'Read family heritage tribute',
    legacyPortraitPublished: 'Archival portrait published with consent',
    legacyPortraitCurated: 'Personal medical lineage · Coimbatore',
    journeyEyebrow: 'Informed Clinical Process',
    journeyHeadline: 'The patient journey, step by step.',
    journeyNote:
      'A general descriptive overview of how consultations are structured to support patient understanding and unhurried informed consent.',
    journeyStagePrefix: 'Stage',
    journeyPatientRoleHeading: 'How You Participate',
    educationEyebrow: 'Patient Education & Insights',
    educationHeadline: 'Clear explanations to support informed dental decisions.',
    educationResourcesCta: 'Patient resources',
    educationAllCta: 'All articles',
    educationReadCta: 'Read guide',
    educationLeadFooter: 'Educational guide · Personalized care follows clinical exam',
    gratitudeEyebrow: 'With Gratitude',
    gratitudeBody:
      'Every step forward has been made possible through the trust of our patients, the dedication of our team and the encouragement of friends and family.',
    gratitudeAttribution: 'Dr. Vishnu & the Bellie Dental Clinic team, Coimbatore',
  },
  ta: {
    heroDescriptor: 'பெல்லி டென்டல் கிளினிக் · ஆர்.எஸ். புரம், கோவை',
    heroCoordinate: 'ஆர்.எஸ். புரம் · கோயம்புத்தூர் · 1960-கள் முதல்',
    heroLine1: 'அக்கறையின் பாரம்பரியம்.',
    heroLine2: 'நாளைய மருத்துவப் பார்வை.',
    heroSupporting:
      'கோவை ஆர்.எஸ். புரம் கௌலி பிரவுன் ரோட்டில் அமைந்துள்ள பெல்லி டென்டல் கிளினிக்கில் வேர் சிகிச்சை, இயற்கைப் பல் பாதுகாப்பு மற்றும் தெளிவான ஆலோசனைகளை மருத்துவர் விஷ்ணு வழங்குகிறார்.',
    heroPrimaryCta: 'மருத்துவர் விஷ்ணு பற்றி',
    heroSecondaryCta: 'நேர முன்பதிவு / அழைப்பு கோர',
    heroCallCta: 'கிளினிக்கை அழைக்க',
    heroDirectionsCta: 'வழிகாட்டி (குமரன் மருத்துவமனை அருகில்)',
    heroPortraitCaptionTitle: 'மருத்துவர் விஷ்ணு',
    heroPortraitCaptionSub: 'பல் அறுவை சிகிச்சை நிபுணர் · பெல்லி டென்டல் கிளினிக்',
    skipToContent: 'முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்',
    appointmentCta: 'நேர முன்பதிவு',
    identityStrip: [
      { label: 'முதன்மை சிகிச்சை', detail: 'வேர் சிகிச்சை & இயற்கைப் பல் பாதுகாப்பு' },
      { label: 'அமைவிடம்', detail: '28 கௌலி பிரவுன் ரோடு, ஆர்.எஸ். புரம், கோவை' },
      { label: 'பாரம்பரியம்', detail: '1960-களில் நிறுவப்பட்ட பெல்லி டென்டல் கிளினிக்' },
      { label: 'மொழி வசதி', detail: 'தமிழ் & ஆங்கிலத்தில் தெளிவான ஆலோசனை' },
    ],
    meetDoctorEyebrow: 'மருத்துவர் விஷ்ணு & பாரம்பரியம்',
    meetDoctorHeadline: 'கோவையில் தலைமுறைகளாகத் தொடரும் கனிவான பராமரிப்பு.',
    meetDoctorBody1:
      'சென்னையில் பல் பாதுகாப்புப் பயிற்சி மற்றும் சிறப்பு வேர் சிகிச்சை ஆலோசனைப் பணிக்குப் பிறகு, 1960-களின் பிற்பகுதியில் டாக்டர் கேப்டன் ஆர். பெல்லி நிறுவிய கோவை பெல்லி டென்டல் கிளினிக்கின் பாரம்பரியத்தை மருத்துவர் விஷ்ணு தொடர்ந்து முன்னெடுக்கிறார்.',
    meetDoctorBody2:
      'மருத்துவக் குடும்பத்தின் மூன்றாம் தலைமுறையாக (தாத்தா டாக்டர் கே. என். செங்கோட்டையன், தந்தை டாக்டர் கே. எஸ். ஸ்ரீதர்), ஒவ்வொரு நோயாளரின் பிரச்சனையையும் பொறுமையாகக் கேட்டு, சிகிச்சை வழிகளைத் தெளிவாக விளக்கிய பின்பே சிகிச்சையைத் தொடங்குகிறார்.',
    meetDoctorQuoteCaption: 'நிறைவை நோக்கிய தொடர் பயணம் — பெல்லி டென்டல் கிளினிக் நெறி',
    meetDoctorHeritageSummary:
      'மூன்று தலைமுறை மருத்துவ அறநெறியுடன் நவீன லூப் உருப்பெருக்கி மற்றும் தேவைக்கேற்ற டிஜிட்டல் பரிசோதனைகள்.',
    meetDoctorCta: 'மருத்துவர் அறிமுகம்',
    meetDoctorJourneyCta: 'பயணம் & குடும்ப மரபு',
    expertiseEyebrow: 'பல் மருத்துவ சிகிச்சைகள்',
    expertiseHeadline: 'இயற்கைப் பற்களைப் பாதுகாக்கும் துல்லியமான சிகிச்சைகள்.',
    expertiseViewAll: 'அனைத்து சிகிச்சைகள்',
    expertiseExploreCta: 'விவரம் காண்க',
    expertiseInteractiveLink: 'கிளினிக் கருவிகள் & கிருமி நீக்க முறைகளைப் பார்க்க',
    expertisePhotoCaption:
      'துல்லியமான வேர் சிகிச்சையின்போது உருப்பெருக்கி லூப் மற்றும் ஒளி அமைப்புடன் மருத்துவர் விஷ்ணு.',
    clinicEyebrow: 'பெல்லி டென்டல் கிளினிக் சூழல்',
    clinicHeadline: 'ஆர்.எஸ். புரத்தில் அமைதியான, வசதியான கிளினிக்.',
    clinicLead:
      'குமரன் மருத்துவமனை அருகில் ஐந்து தசாப்தங்களாகத் தொடரும் நம்பிக்கையான சேவை — மூத்த குடிமக்களும் அச்சமின்றி வரும் வகையில் அமைக்கப்பட்டுள்ளது.',
    clinicExploreCta: 'கிளினிக் வரலாறு & அறைகள்',
    clinicGalleryCta: 'புகைப்படத் தொகுப்பு',
    clinicHighlights: [
      'தமிழ் மற்றும் ஆங்கிலத்தில் அன்பான வரவேற்பு & தெளிவான விளக்கம்',
      'உருப்பெருக்கி மற்றும் ஒளி வசதியுடன் கூடிய அமைதியான சிகிச்சை அறைகள்',
      'மருத்துவத் தேவை உள்ளபோது மட்டுமே CBCT & டிஜிட்டல் ஸ்கேனர்',
      'கடுமையான ஆட்டோகிளேவ் கிருமி நீக்க மற்றும் சுகாதார நடைமுறைகள்',
    ],
    homeFaqEyebrow: 'நோயாளர் கேள்விகள் · கோவை',
    homeFaqHeadline: 'வருகைக்கு முன் பயனுள்ள பதில்கள்.',
    homeFaqAllCta: 'அனைத்து கேள்விகள்',
    homeFaqInsightsCta: 'கிளினிக் வரலாறு & அறைகள்',
    contactEyebrow: 'வருகை & அழைப்பு',
    contactHeadline: 'ஆர்.எஸ். புரம், கோவையில் பெல்லி டென்டல் கிளினிக்கை அணுகவும்.',
    contactAppointmentCta: 'ஆலோசனை அழைப்பு கோரவும்',
    contactFullCta: 'முழு தொடர்பு விவரங்கள்',
    contactAddressTitle: 'கிளினிக் முகவரி',
    contactHoursTitle: 'ஆலோசனை நேரம்',
    contactHoursPending:
      'நேர முன்பதிவு கோரிக்கை அனுப்பினால், காலை அல்லது மாலை உகந்த நேரத்தை கிளினிக் வரவேற்பறை ஒருங்கிணைக்கும்.',
    contactReceptionTitle: 'வரவேற்பு & அழைப்பு கோரிக்கை',
    contactReceptionPending:
      'விரைவான நேர ஒருங்கிணைப்பிற்கு இணையதளம் வழியாக அழைப்புக் கோரிக்கை அனுப்பலாம்.',
    footerPortfolioHeading: 'மருத்துவர் விஷ்ணு',
    footerClinicalHeading: 'கிளினிக் & வருகை',
    footerComplianceHeading: 'தகவல்கள்',
    footerLegalNote:
      'இந்த இணையதளத் தகவல்கள் நேரடி மருத்துவப் பரிசோதனைக்கு மாற்றாகாது.',
    appointmentNonConfirmNotice:
      'கோரிக்கை அனுப்புவது உடனடி முன்பதிவை உறுதி செய்யாது — கிளினிக் வரவேற்பறை நேரடியாகத் தொடர்பு கொண்டு நேரத்தை உறுதி செய்யும்.',
    mobileDirectionsLabel: 'வழிகாட்டி',
    anatomyEyebrow: 'பெல்லி டென்டல் கிளினிக் · மருத்துவமனை வசதிகள்',
    anatomyHeadline: 'நவீன டிஜிட்டல் துல்லியமும் உயர்ந்த சுகாதார ஒழுங்கும்.',
    anatomyLead:
      'ஆர்.எஸ். புரம் கிளினிக்கில் உள்ள கருவிகள் அனைத்தும் மருத்துவத் தேவையின் அடிப்படையில் பாதுகாப்பான, கனிவான சிகிச்சைக்குப் பயன்படுகின்றன.',
    technologyEyebrow: 'கிளினிக் கருவிகள் & சுகாதாரம்',
    technologyHeadline: 'அக்கறைக்குத் துணைநிற்கும் கருவிகள்.',
    technologyLead:
      'நவீன டிஜிட்டல் கருவிகள் மருத்துவரின் பரிசோதனைக்குத் துணைபுரிகின்றன. CBCT போன்ற 3D ஸ்கேன்கள் மருத்துவத் தேவை உள்ளவர்களுக்கு மட்டுமே பரிந்துரைக்கப்படும்.',
    technologyGuideLink: 'கிளினிக் கருவிகள் & கிருமி நீக்க வழிகாட்டி',
    technologyTabCbct: '3D CBCT தள வரைபடம்',
    technologyTabScan: 'டிஜிட்டல் ஸ்கேனர் அனுபவம்',
    technologyFootnote:
      'இத்தகைய வரைபடங்கள் நேரடி மருத்துவப் பரிசோதனைக்குத் துணையாக நோயாளர் புரிதலுக்கு மட்டுமே உதவுகின்றன.',
    timelineEyebrow: 'தலைமுறைத் தொடர்ச்சி',
    timelineHeadline: '1960-களில் தொடங்கி நவீன டிஜிட்டல் மருத்துவம் வரை.',
    timelineSubtitle:
      'குடும்ப மருத்துவ அறம், மருத்துவப் பயிற்சி மற்றும் பெல்லி டென்டல் கிளினிக்கின் பரிணாம வளர்ச்சியைக் காட்டும் காலவரிசை.',
    timelineDateNote:
      'மருத்துவர் விஷ்ணுவுடன் சரிபார்க்கப்பட்ட வரலாற்றுப் பதிவுகளின் அடிப்படையில் இக்காலவரிசை அமைக்கப்பட்டுள்ளது.',
    philosophyEyebrow: 'சிகிச்சைத் தத்துவம்',
    philosophyHeadline: 'நிறைவை நோக்கிய தொடர் பயணம்.',
    philosophyNote:
      'அமைதியான ஆலோசனை, தெளிவான விளக்கம் மற்றும் மருத்துவ ஒழுங்கு ஆகியவற்றை வழிநடத்தும் ஐந்து அடிப்படைக் கோட்பாடுகள்.',
    legacyEyebrow: 'மூன்று தலைமுறை மருத்துவ மரபு',
    legacyHeadline: 'தலைமுறைகளாகத் தொடரும் மருத்துவ அறம்.',
    legacyCta: 'குடும்ப மருத்துவ மரபு',
    legacyPortraitPublished: 'குடும்ப ஒப்புதலுடன் வெளியிடப்பட்ட புகைப்படம்',
    legacyPortraitCurated: 'தலைமுறை மருத்துவ மரபு · கோயம்புத்தூர்',
    journeyEyebrow: 'நோயாளர் ஆலோசனை முறை',
    journeyHeadline: 'சிகிச்சைப் பயணம் — படிப்படியான விளக்கம்.',
    journeyNote:
      'நோயாளரின் புரிதல் மற்றும் சம்மதத்துடன் கூடிய அமைதியான ஆலோசனை முறைகளின் பொதுவான விளக்கம்.',
    journeyStagePrefix: 'நிலை',
    journeyPatientRoleHeading: 'நோயாளராக உங்கள் பங்கு',
    educationEyebrow: 'நோயாளர் விழிப்புணர்வு',
    educationHeadline: 'சரியான முடிவெடுக்க உதவும் எளிய மருத்துவக் கட்டுரைகள்.',
    educationResourcesCta: 'நோயாளர் வழிகாட்டி',
    educationAllCta: 'அனைத்து கட்டுரைகள்',
    educationReadCta: 'கட்டுரையைப் படிக்க',
    educationLeadFooter: 'மருத்துவக் கல்வி வழிகாட்டி · நேரடிப் பரிசோதனைக்குப் பின் சிகிச்சை',
    gratitudeEyebrow: 'நன்றியுடன்',
    gratitudeBody:
      'எங்கள் நோயாளர்களின் நம்பிக்கை, மருத்துவக் குழுவினரின் அர்ப்பணிப்பு மற்றும் நண்பர்கள், குடும்பத்தினரின் ஊக்கமே ஒவ்வொரு முன்னேற்றத்திற்கும் அடித்தளம்.',
    gratitudeAttribution: 'மருத்துவர் விஷ்ணு & பெல்லி டென்டல் கிளினிக் குழு, கோயம்புத்தூர்',
  },
} as const;
