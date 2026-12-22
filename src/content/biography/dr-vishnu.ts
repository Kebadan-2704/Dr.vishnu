export interface BiographySection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly governanceTag: string;
}

export const drVishnuBiography = {
  editorialDisclaimer:
    'Prepared from client-supplied biographical background. Formal degree letters, institution names, graduation years, and State Dental Council registration details are withheld from public credential badges until documentary verification is completed.',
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
    description:
      'Every appointment begins by hearing a patient’s symptoms, prior dental history, concerns, and comfort preferences without rushing.',
  },
  {
    step: '02',
    title: 'Explain clearly.',
    description:
      'Clinical findings and radiographs are walked through in plain language—and in English or Tamil—so patients never feel left in the dark.',
  },
  {
    step: '03',
    title: 'Plan thoughtfully.',
    description:
      'Diagnostic records and digital tools are selected strictly according to clinical necessity, weighing tooth preservation alongside long-term function.',
  },
  {
    step: '04',
    title: 'Treat with precision.',
    description:
      'Focused attention to anatomical detail, careful isolation, structured sterilization, and measured pacing guide every clinical procedure.',
  },
  {
    step: '05',
    title: 'Continue to improve.',
    description:
      'Ongoing study, team refinement, and reflective follow-up ensure clinical workflows keep evolving responsibly over time.',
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
    patientRole:
      'Share concerns openly, mention dental anxiety or sensitivity, and bring any prior dental X-rays or medication lists if available.',
  },
  {
    id: 'clinical-evaluation',
    step: '02',
    title: 'Clinical Evaluation',
    tamilTitle: 'மருத்துவ பரிசோதனை',
    summary:
      'A methodical oral examination supported, only where clinically appropriate, by targeted dental radiographs, intraoral scans, or selective 3D CBCT imaging.',
    patientRole:
      'Diagnostic imaging is recommended based on clinical need rather than a fixed package; feel free to ask why each check is advised.',
  },
  {
    id: 'explanation-and-planning',
    step: '03',
    title: 'Explanation & Treatment Planning',
    tamilTitle: 'விளக்கம் மற்றும் சிகிச்சைத் திட்டம்',
    summary:
      'Reviewing clinical findings visually together, discussing reasonable treatment options, expected timelines, and care considerations prior to starting treatment.',
    patientRole:
      'Take time to ask questions, understand alternatives such as tooth preservation versus replacement, and provide informed consent at your pace.',
  },
  {
    id: 'treatment',
    step: '04',
    title: 'Treatment',
    tamilTitle: 'சிகிச்சை செயல்முறை',
    summary:
      'Care carried out under structured sterilization protocols, magnification or digital guidance where indicated, and attentive comfort check-ins.',
    patientRole:
      'Let the clinical team know immediately if you need a pause during care; treatment pacing adapts to your comfort.',
  },
  {
    id: 'follow-up',
    step: '05',
    title: 'Follow-Up',
    tamilTitle: 'தொடர் கண்காணிப்பு',
    summary:
      'Clear post-procedure guidance, review visits when needed to verify healing or restoration fit, and long-term preventive support.',
    patientRole:
      'Contact the clinic promptly if healing feels unexpected and maintain periodic oral health reviews.',
  },
] as const;
