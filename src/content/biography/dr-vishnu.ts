export interface BiographySection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly governanceTag: string;
}

export const drVishnuBiography = {
  editorialDisclaimer:
    'Biographical record prepared alongside Dr. Vishnu. Formal degree titles and State Dental Council registration details are incorporated upon final document confirmation.',
  sections: [
    {
      id: 'journey-rooted-in-care',
      heading: 'A Journey Rooted in Care',
      governanceTag: 'Client-supplied biographical narrative; exact institutional years pending verification',
      paragraphs: [
        'Dr. Vishnu’s professional path reflects a sustained commitment to clinical precision, thoughtful patient communication, and continuous learning in dentistry.',
        'Following foundational dental training and advanced postgraduate education in Chennai centered on tooth preservation, conservative restorative principles, and endodontics, he spent his early clinical years practicing as a visiting endodontic consultant across dental clinics in Chennai.',
        'That consultant chapter deepened his hands-on experience in managing complex root canal cases and preserving natural tooth structure wherever clinically feasible. Today, his clinical interests span root canal treatment, conservative and restorative dentistry, dental implants, and digital treatment workflows.',
      ],
    },
    {
      id: 'carrying-forward-a-legacy',
      heading: 'Carrying Forward a Legacy',
      governanceTag: 'Bellie Dental Clinic heritage narrative',
      paragraphs: [
        'After his years of clinical practice in Chennai, Dr. Vishnu established his practice in Coimbatore at Bellie Dental Clinic in R.S. Puram.',
        'Founded in the late 1960s by Dr. Capt. R. Bellie, the clinic carries a legacy of more than five decades of dental care in Coimbatore. Rather than starting from scratch, Dr. Vishnu focused on honoring the clinic’s established principles while steadily expanding clinical capabilities and modernizing patient care.',
      ],
    },
    {
      id: 'commitment-to-digital-dentistry',
      heading: 'A Commitment to Digital Dentistry',
      governanceTag: 'Client-supplied technology overview',
      paragraphs: [
        'Dr. Vishnu approaches dental technology as a supportive instrument for clinical clarity—never as a substitute for clinical examination or sound professional judgment.',
        'Incorporating Cone Beam Computed Tomography (CBCT) when clinically indicated, optical intraoral scanning, and digitally guided surgical planning enables clearer anatomical assessment and more transparent discussions with patients before care begins.',
      ],
    },
    {
      id: 'patient-care-as-a-priority',
      heading: 'Patient Care as a Priority',
      governanceTag: 'Clinical care philosophy',
      paragraphs: [
        'Clear, unhurried communication sits at the center of every consultation. Patients should understand what is happening with their oral health, which treatment pathways exist, and the practical considerations of each choice before making an informed decision.',
        'Careful attention to instrument sterilization, clinical protocols, individualized planning, and post-treatment follow-up forms the daily discipline of the clinic.',
      ],
    },
    {
      id: 'generations-of-medical-values',
      heading: 'Generations of Medical Values',
      governanceTag: 'Family heritage (names supplied by client)',
      paragraphs: [
        'Raised in a family of physicians—as the grandson of Dr. K. N. Sengottaiyan and the son of Dr. K. S. Sridhar—Dr. Vishnu grew up observing the quiet responsibilities that come with healthcare.',
        'Values of personal integrity, steadiness under responsibility, and respect for each patient continue to guide how he practices dentistry.',
      ],
    },
    {
      id: 'perfection-is-a-journey',
      heading: 'Perfection Is a Journey',
      governanceTag: 'Proposed practice philosophy theme (awaiting direct quote approval)',
      paragraphs: [
        'Clinical growth is an ongoing discipline rather than a fixed milestone. Guided by the trust of patients, collaboration with colleagues, and support from the clinical team, friends, and family, Bellie Dental Clinic continues to refine its clinical craft each day.',
      ],
    },
  ] satisfies readonly BiographySection[],
} as const;

export const fivePhilosophyPrinciples = [
  {
    step: '01',
    title: 'Listen carefully.',
    tamilTitle: 'கவனமாகக் கேட்டல்.',
    description:
      'Every appointment begins by hearing a patient’s symptoms, prior dental history, concerns, and comfort preferences without rushing.',
    tamilDescription:
      'ஒவ்வொரு சந்திப்பும் நோயாளியின் அறிகுறிகள், முந்தைய அனுபவங்கள் மற்றும் விருப்பங்களை அவசரமின்றி கவனமாகக் கேட்பதில் தொடங்குகிறது.',
  },
  {
    step: '02',
    title: 'Explain clearly.',
    tamilTitle: 'தெளிவாக விளக்குதல்.',
    description:
      'Clinical findings and radiographs are walked through in plain language—and in English or Tamil—so patients never feel left in the dark.',
    tamilDescription:
      'பரிசோதனை முடிவுகளையும் எக்ஸ்-ரே விவரங்களையும் தமிழ் அல்லது ஆங்கிலத்தில் எளிய மொழியில் தெளிவாக விளக்குகிறோம்.',
  },
  {
    step: '03',
    title: 'Plan thoughtfully.',
    tamilTitle: 'சிந்தித்துத் திட்டமிடல்.',
    description:
      'Diagnostic records and digital tools are selected strictly according to clinical necessity, weighing tooth preservation alongside long-term function.',
    tamilDescription:
      'மருத்துவத் தேவைக்கு ஏற்ப மட்டுமே பரிசோதனைக் கருவிகளைத் தேர்ந்தெடுத்து, இயற்கைப் பல் பாதுகாப்பிற்கு முன்னுரிமை அளிக்கிறோம்.',
  },
  {
    step: '04',
    title: 'Treat with precision.',
    tamilTitle: 'துல்லியமாகச் சிகிச்சை.',
    description:
      'Focused attention to anatomical detail, careful isolation, structured sterilization, and measured pacing guide every clinical procedure.',
    tamilDescription:
      'நுண்ணிய உடற்கூறியல் கவனம், கடுமையான கிருமி நீக்க முறைகள் மற்றும் அமைதியான செயல்முறையுடன் சிகிச்சை வழங்கப்படுகிறது.',
  },
  {
    step: '05',
    title: 'Continue to improve.',
    tamilTitle: 'தொடர்ந்து மேம்படுதல்.',
    description:
      'Ongoing study, team refinement, and reflective follow-up ensure clinical workflows keep evolving responsibly over time.',
    tamilDescription:
      'தொடர் மருத்துவக் கல்வி, குழுப் பயிற்சி மற்றும் பின்தொடர்தல் மூலம் சிகிச்சைத் தரத்தைத் தொடர்ந்து உயர்த்துகிறோம்.',
  },
] as const;

export const patientJourneyStages = [
  {
    id: 'consultation',
    step: '01',
    title: 'Consultation',
    tamilTitle: 'முதல் ஆலோசனை',
    summary:
      'An unhurried conversation about what brought you in, your general medical history, medications, and what matters most for your comfort.',
    tamilSummary:
      'உங்கள் பல் பிரச்சனை, பொது மருத்துவ வரலாறு, மருந்துகள் மற்றும் வசதி குறித்த அவசரமற்ற உரையாடலுடன் சந்திப்பு தொடங்குகிறது.',
    patientRole:
      'Share concerns openly, mention dental anxiety or sensitivity, and bring any prior dental X-rays or medication lists if available.',
    tamilPatientRole:
      'உங்கள் சந்தேகங்களைத் தயக்கமின்றிப் பகிருங்கள்; பழைய எக்ஸ்-ரே அல்லது மருந்துப் பட்டியல் இருந்தால் கொண்டு வரவும்.',
  },
  {
    id: 'clinical-evaluation',
    step: '02',
    title: 'Clinical Evaluation',
    tamilTitle: 'மருத்துவ பரிசோதனை',
    summary:
      'A methodical oral examination supported, only where clinically appropriate, by targeted dental radiographs, intraoral scans, or selective 3D CBCT imaging.',
    tamilSummary:
      'முழுமையான வாய்ப்பகுதி பரிசோதனையுடன், மருத்துவத் தேவை உள்ளபோது மட்டுமே எக்ஸ்-ரே, ஸ்கேன் அல்லது 3D CBCT பரிசோதனை மேற்கொள்ளப்படும்.',
    patientRole:
      'Diagnostic imaging is recommended based on clinical need rather than a fixed package; feel free to ask why each check is advised.',
    tamilPatientRole:
      'ஒவ்வொரு பரிசோதனையும் மருத்துவத் தேவையின் அடிப்படையிலேயே பரிந்துரைக்கப்படும்; காரணத்தைக் கேட்டுத் தெரிந்துகொள்ளலாம்.',
  },
  {
    id: 'explanation-and-planning',
    step: '03',
    title: 'Explanation & Treatment Planning',
    tamilTitle: 'விளக்கம் மற்றும் சிகிச்சைத் திட்டம்',
    summary:
      'Reviewing clinical findings visually together, discussing reasonable treatment options, expected timelines, and care considerations prior to starting treatment.',
    tamilSummary:
      'பரிசோதனை முடிவுகளைத் திரையில் காண்பித்து, சிகிச்சை வழிகள், கால அளவு மற்றும் பராமரிப்பு முறைகள் முழுமையாக விளக்கப்படும்.',
    patientRole:
      'Take time to ask questions, understand alternatives such as tooth preservation versus replacement, and provide informed consent at your pace.',
    tamilPatientRole:
      'பல்லைப் பாதுகாத்தல் மற்றும் மாற்று வழிகள் குறித்துக் கேள்விகள் கேட்டுத் தெளிவான சம்மதத்துடன் முடிவெடுக்கலாம்.',
  },
  {
    id: 'treatment',
    step: '04',
    title: 'Treatment',
    tamilTitle: 'சிகிச்சை செயல்முறை',
    summary:
      'Care carried out under structured sterilization protocols, magnification or digital guidance where indicated, and attentive comfort check-ins.',
    tamilSummary:
      'உயர்ந்த கிருமி நீக்க நெறிமுறைகள், தேவைக்கேற்ப நுண்ணோக்கி அல்லது டிஜிட்டல் வழிகாட்டுதல் மற்றும் நோயாளர் வசதியுடன் சிகிச்சை நடைபெறும்.',
    patientRole:
      'Let the clinical team know immediately if you need a pause during care; treatment pacing adapts to your comfort.',
    tamilPatientRole:
      'சிகிச்சையின்போது சற்று இளைப்பாற விரும்பினால் உடனே தெரிவிக்கலாம்; உங்கள் வசதிக்கேற்ப நேரம் அமையும்.',
  },
  {
    id: 'follow-up',
    step: '05',
    title: 'Follow-Up',
    tamilTitle: 'தொடர் கண்காணிப்பு',
    summary:
      'Clear post-procedure guidance, review visits when needed to verify healing or restoration fit, and long-term preventive support.',
    tamilSummary:
      'சிகிச்சைக்குப் பிந்தைய தெளிவான வழிமுறைகள், குணமடைதலைச் சரிபார்க்கும் மறுஆய்வு சந்திப்புகள் மற்றும் நீண்டகால பராமரிப்பு ஆலோசனைகள்.',
    patientRole:
      'Contact the clinic promptly if healing feels unexpected and maintain periodic oral health reviews.',
    tamilPatientRole:
      'குணமடைவதில் ஏதேனும் அசௌகரியம் இருந்தால் கிளினிக்கைத் தொடர்பு கொள்ளவும்; வழக்கமான பரிசோதனைகளைத் தொடரவும்.',
  },
] as const;
