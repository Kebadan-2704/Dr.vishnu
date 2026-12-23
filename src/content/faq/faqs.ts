export interface FaqItem {
  readonly id: string;
  readonly category: 'Appointments & Clinic' | 'Clinical Treatments' | 'Digital Technology' | 'Safety & Preparation';
  readonly question: string;
  readonly tamilQuestion: string;
  readonly answer: string;
  readonly tamilAnswer: string;
}

export interface GlossaryTerm {
  readonly term: string;
  readonly tamilTerm: string;
  readonly definition: string;
  readonly tamilDefinition: string;
}

export const clinicFaqs: readonly FaqItem[] = [
  {
    id: 'confirming-appointment',
    category: 'Appointments & Clinic',
    question: 'Does submitting the online appointment inquiry immediately confirm my slot?',
    tamilQuestion: 'இணையதளத்தில் நேர முன்பதிவு கோரிக்கை அனுப்பினால் உடனே நேரம் உறுதியாகிவிடுமா?',
    answer:
      'No. Submitting the online inquiry form requests a preferred date and time period, after which clinic staff contact you to confirm an actual appointment slot. Do not assume an appointment is confirmed until the clinic confirms directly.',
    tamilAnswer:
      'இல்லை. இணையதளப் படிவம் உங்கள் விருப்ப தேதி மற்றும் நேரத்தைப் பதிவு செய்ய மட்டுமே. மருத்துவமனை ஊழியர்கள் நேரடியாகத் தொடர்பு கொண்டு உறுதிப்படுத்திய பின்னரே நேரம் இறுதியாகும்.',
  },
  {
    id: 'clinic-location',
    category: 'Appointments & Clinic',
    question: 'Where is Bellie Dental Clinic located in Coimbatore?',
    tamilQuestion: 'பெல்லி டென்டல் கிளினிக் கோவையில் எங்கு அமைந்துள்ளது?',
    answer:
      'The clinic is located at 28, Cowley Brown Road, R.S. Puram, near Kumaran Hospital, Coimbatore, Tamil Nadu.',
    tamilAnswer:
      'கோயம்புத்தூர் ஆர்.எஸ். புரம், குமரன் மருத்துவமனை அருகில், 28, கௌலி பிரவுன் ரோடு முகவரியில் அமைந்துள்ளது.',
  },
  {
    id: 'what-to-bring',
    category: 'Safety & Preparation',
    question: 'What should I bring to my initial consultation?',
    tamilQuestion: 'முதல் ஆலோசனைக்கு வரும்போது என்ன எடுத்து வர வேண்டும்?',
    answer:
      'Please bring your current list of medications, notes on medical conditions or allergies, and any recent dental X-rays or scans if you already possess them. Please do not upload medical records or clinical photos through the online inquiry form.',
    tamilAnswer:
      'நீங்கள் தற்போது எடுத்துக்கொள்ளும் மருந்துகளின் பட்டியல், உடல்நல விவரங்கள் மற்றும் பழைய பல் எக்ஸ்-ரே இருந்தால் எடுத்து வரவும். இணையதளப் படிவத்தில் மருத்துவ ஆவணங்களோ புகைப்படங்களோ பதிவேற்ற வேண்டாம்.',
  },
  {
    id: 'cbct-every-patient',
    category: 'Digital Technology',
    question: 'Does every patient need a 3D CBCT scan?',
    tamilQuestion: 'அனைத்து நோயாளிகளுக்கும் 3D CBCT ஸ்கேன் கட்டாயமா?',
    answer:
      'No. CBCT imaging is selected strictly according to clinical necessity—for example, complex root canal anatomy, surgical planning, or dental implant evaluation. Many routine dental checks only need a clinical exam or focused 2D radiograph.',
    tamilAnswer:
      'இல்லை. மருத்துவர் பரிசோதித்து மருத்துவத் தேவை இருந்தால் மட்டுமே (உதாரணமாக சிக்கலான வேர் சிகிச்சை அல்லது இம்பிளான்ட் திட்டமிடல்) 3D CBCT ஸ்கேன் பரிந்துரைக்கப்படும்.',
  },
  {
    id: 'root-canal-purpose',
    category: 'Clinical Treatments',
    question: 'Why try to save a tooth with root canal treatment instead of removing it?',
    tamilQuestion: 'பல்லை எடுப்பதற்குப் பதிலாக வேர் சிகிச்சை மூலம் பாதுகாப்பது ஏன் சிறந்தது?',
    answer:
      'Preserving a sound natural tooth maintains natural chewing sensation, helps keep adjacent teeth stable, and supports natural jawbone contours. Treatment choices are always explained alongside realistic alternatives during your consultation.',
    tamilAnswer:
      'இயற்கைப் பல்லைப் பாதுகாப்பது இயல்பான மெல்லும் உணர்வையும் தாடை எலும்பின் வலிமையையும் காக்க உதவும். உங்கள் பல்லின் நிலையைப் பரிசோதித்த பின்னரே உகந்த சிகிச்சை விளக்கப்படும்.',
  },
  {
    id: 'website-diagnosis',
    category: 'Safety & Preparation',
    question: 'Can this website diagnose tooth pain or recommend treatment for my specific symptoms?',
    tamilQuestion: 'இந்த இணையதளம் எனது பல் வலிக்கு நேரடியாக மருத்துவ ஆலோசனை வழங்குமா?',
    answer:
      'No. All educational articles, diagrams, and interactive 3D tooth or implant models on this website are purely for general understanding and never replace an in-person clinical evaluation.',
    tamilAnswer:
      'இல்லை. இந்த இணையதளத்தில் உள்ள தகவல்களும் 3D மாதிரிகளும் பொதுவான விழிப்புணர்வுக்காக மட்டுமே; இவை நேரடி மருத்துவப் பரிசோதனைக்கு மாற்றாகாது.',
  },
] as const;

export const dentalGlossary: readonly GlossaryTerm[] = [
  {
    term: 'Enamel',
    tamilTerm: 'பல் எனாமல் (வெளிப்புற கடின அடுக்கு)',
    definition:
      'The mineralized outer shell covering the crown of a tooth, protecting deeper layers from daily chewing wear and temperature shifts.',
    tamilDefinition:
      'பல்லின் வெளிப்புறத்தை மூடியுள்ள மிகவும் கடினமான பாதுகாப்பு அடுக்கு; வெப்பம் மற்றும் மெல்லும் தேய்மானத்திலிருந்து உள் அடுக்குகளைக் காக்கிறது.',
  },
  {
    term: 'Dentin',
    tamilTerm: 'டென்டின் (நடு அடுக்கு)',
    definition:
      'The resilient supportive tissue directly beneath enamel that surrounds the pulp chamber and transmits sensory signals.',
    tamilDefinition:
      'எனாமலுக்கு அடியில் உள்ள மீள்தன்மை கொண்ட நடு அடுக்கு; இது பல் நரம்பு அறையைச் சுற்றி அமைந்துள்ளது.',
  },
  {
    term: 'Dental Pulp',
    tamilTerm: 'பல் நரம்பு அறை (பல்ப்)',
    definition:
      'The inner chamber and root canals housing blood vessels and nerve fibers inside a tooth.',
    tamilDefinition:
      'பல்லின் மையப் பகுதியிலும் வேர் குழாய்களிலும் உள்ள இரத்த நாளங்கள் மற்றும் நரம்பு நார்கள் கொண்ட உயிர் திசு.',
  },
  {
    term: 'CBCT (Cone Beam Computed Tomography)',
    tamilTerm: 'முப்பரிமாண பல் ஸ்கேன் (CBCT)',
    definition:
      'Focused 3D radiographic imaging used selectively when axial, sagittal, and coronal cross-sections clarify complex anatomy.',
    tamilDefinition:
      'சிக்கலான வேர் அமைப்பு மற்றும் எலும்பு அளவுகளைத் துல்லியமாகக் காணத் தேவைப்படும்போது எடுக்கப்படும் முப்பரிமாண எக்ஸ்-ரே பரிசோதனை.',
  },
  {
    term: 'Intraoral Scanner',
    tamilTerm: 'டிஜிட்டல் பல் அளவு ஸ்கேனர்',
    definition:
      'A handheld optical camera used to capture a digital 3D surface model of teeth and gums without conventional putty trays.',
    tamilDefinition:
      'அச்சு மாவு இல்லாமல், கையடக்க ஒளி கேமரா மூலம் பற்கள் மற்றும் ஈறுகளின் டிஜிட்டல் 3D வடிவத்தைப் பதிவு செய்யும் கருவி.',
  },
  {
    term: 'Abutment',
    tamilTerm: 'அபட்மென்ட் (இணைப்புப் பகுதி)',
    definition:
      'The precision connector joining an underlying dental implant fixture to the visible replacement crown.',
    tamilDefinition:
      'தாடை எலும்பில் பொருத்தப்பட்ட இம்பிளான்ட் வேரையும் மேலே உள்ள செயற்கைப் பல் கிரீடத்தையும் இணைக்கும் துல்லியப் பகுதி.',
  },
] as const;
