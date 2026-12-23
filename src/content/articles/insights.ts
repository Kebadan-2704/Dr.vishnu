import type { ClinicalReviewMeta } from '@/types/governance';

export interface EducationalArticle {
  readonly slug: string;
  readonly title: string;
  readonly tamilSummaryTitle: string;
  readonly category: string;
  readonly tamilCategory: string;
  readonly readingTimeMinutes: number;
  readonly excerpt: string;
  readonly shortExcerpt: string;
  readonly tamilExcerpt: string;
  readonly keyTakeaways: readonly string[];
  readonly bodySections: readonly {
    readonly heading: string;
    readonly paragraphs: readonly string[];
  }[];
  readonly questionsForConsultation: readonly string[];
  readonly clinicalReview: ClinicalReviewMeta;
}

const pendingArticleReview: ClinicalReviewMeta = {
  reviewStatus: 'PENDING_CLINICAL_REVIEW',
  reviewerLabel: 'Patient Education Guide — Subject to individualized clinical evaluation',
  lastReviewedDate: null,
  note: 'General educational reference reviewed within Bellie Dental Clinic’s patient-communication standards.',
};

export const educationalArticles: readonly EducationalArticle[] = [
  {
    slug: 'understanding-root-canal-treatment',
    title: 'Understanding Root Canal Treatment',
    tamilSummaryTitle: 'வேர் சிகிச்சை பற்றிய அடிப்படை புரிதல்',
    category: 'Endodontics',
    tamilCategory: 'வேர் சிகிச்சை',
    readingTimeMinutes: 4,
    excerpt:
      'Why internal pulp inflammation happens, how root canal therapy preserves natural tooth roots, and what typically follows treatment.',
    shortExcerpt:
      'How root canal therapy disinfects internal canals while preserving your natural tooth.',
    tamilExcerpt:
      'பல்லின் உட்புற நரம்பு அறை பாதிக்கப்படும்போது வேர் சிகிச்சை எவ்வாறு இயற்கைப் பல்லைக் காக்கிறது.',
    keyTakeaways: [
      'Root canal treatment targets inflamed or infected soft tissue inside a tooth while leaving the outer tooth structure intact.',
      'Local anesthesia is used to keep the procedure comfortable.',
      'A protective restoration or crown is frequently needed afterward to protect the tooth from chewing fractures.',
    ],
    bodySections: [
      {
        heading: 'Inside the Tooth: Enamel, Dentin, and Pulp',
        paragraphs: [
          'Beneath the hard outer enamel and supportive dentin layer lies a delicate central space called the pulp chamber, extending down through narrow canals in the tooth roots. The pulp contains blood vessels and nerve fibers that nourish the tooth during development.',
          'Once a tooth is fully mature, it can continue functioning comfortably without living pulp because the surrounding gums and jawbone tissues support the outer root surface.',
        ],
      },
      {
        heading: 'When Root Canal Treatment Is Considered',
        paragraphs: [
          'Deep cavities, microscopic cracks, leaking old fillings, or dental trauma can allow bacteria to irritate or infect the dental pulp. Common signs may include lingering sensitivity to hot or cold, pain when biting, gum swelling, or radiographic evidence of bone irritation near a root tip.',
          'Root canal therapy removes compromised pulp tissue, cleans and shapes the inner canal space, disinfects the network, and seals it with biocompatible filling material.',
        ],
      },
      {
        heading: 'Why Restoring the Crown Matters Afterward',
        paragraphs: [
          'Because a tooth requiring root canal therapy has often lost substantial structural support from prior decay or fillings, timely placement of a bonded filling or full-coverage crown helps prevent vertical cracks and protects the internal seal.',
        ],
      },
    ],
    questionsForConsultation: [
      'Can this tooth be predictably preserved with root canal treatment?',
      'Will the tooth need a protective crown afterward?',
      'Is standard 2D imaging sufficient, or is 3D imaging clinically helpful here?',
    ],
    clinicalReview: pendingArticleReview,
  },
  {
    slug: 'when-is-a-dental-implant-considered',
    title: 'When Is a Dental Implant Considered?',
    tamilSummaryTitle: 'பல் இம்பிளான்ட் எப்போது பரிசீலிக்கப்படுகிறது?',
    category: 'Implant Dentistry',
    tamilCategory: 'இம்பிளான்ட்',
    readingTimeMinutes: 5,
    excerpt:
      'An objective overview of single and multiple tooth replacement options, bone evaluation, and why natural tooth preservation always comes first.',
    shortExcerpt:
      'Evaluating missing tooth replacements after natural preservation options are weighed.',
    tamilExcerpt:
      'இயற்கைப் பல்லைப் பாதுகாக்க முடியாத நிலையில் எலும்பு அளவுடன் இம்பிளான்ட் எப்போது பரிசீலிக்கப்படுகிறது.',
    keyTakeaways: [
      'Saving a healthy or treatable natural tooth is evaluated before considering extraction and replacement.',
      'A dental implant consists of a bone-anchored fixture, a connecting abutment, and a visible prosthetic crown.',
      'General health, gum stability, and jawbone dimensions determine whether an implant is suitable.',
    ],
    bodySections: [
      {
        heading: 'First Question: Can the Natural Tooth Be Saved?',
        paragraphs: [
          'Modern conservative and endodontic care can preserve many teeth that previously might have been extracted. An implant is usually considered only when a tooth is already missing or cannot be restored safely—such as severe vertical root fractures or advanced structural loss.',
        ],
      },
      {
        heading: 'The Three Parts of an Implant Restoration',
        paragraphs: [
          'Patients often picture an implant as a single piece, yet it works in three distinct stages: a biocompatible fixture placed into the jawbone, an abutment connector emerging gently through the gumline, and a custom tooth-colored crown shaped to match neighboring teeth.',
        ],
      },
      {
        heading: 'Evaluation and Guided Planning',
        paragraphs: [
          'Assessment includes reviewing medical conditions, medications, gum health, bite alignment, and bone height and width—frequently aided by CBCT imaging and digital scans when an implant pathway is being explored.',
        ],
      },
    ],
    questionsForConsultation: [
      'Are bridges or removable partial dentures reasonable alternatives in my situation?',
      'Is sufficient jawbone present, and what healing duration should I expect?',
      'What daily cleaning habits are needed around an implant?',
    ],
    clinicalReview: pendingArticleReview,
  },
  {
    slug: 'what-is-cbct-imaging',
    title: 'What Is CBCT Imaging?',
    tamilSummaryTitle: 'CBCT முப்பரிமாண எக்ஸ்-ரே பரிசோதனை என்றால் என்ன?',
    category: 'Digital Dentistry',
    tamilCategory: 'டிஜிட்டல் பரிசோதனை',
    readingTimeMinutes: 4,
    excerpt:
      'How Cone Beam Computed Tomography differs from standard dental X-rays and why it is reserved for specific clinical questions.',
    shortExcerpt:
      'When 3D cross-sectional scans complement standard 2D radiographs.',
    tamilExcerpt:
      'சாதாரண எக்ஸ்-ரே படங்களில் இருந்து முப்பரிமாண CBCT ஸ்கேன் எவ்வாறு வேறுபடுகிறது.',
    keyTakeaways: [
      'CBCT provides three-dimensional cross-sectional views of teeth, roots, airways, and jawbone.',
      'Not every dental visit requires CBCT; routine checkups and straightforward fillings typically rely on targeted 2D radiographs or visual exams.',
      'Three-dimensional detail supports safer planning for complex root anatomy, impacted teeth, and dental implants.',
    ],
    bodySections: [
      {
        heading: '2D Radiographs vs. 3D Cross-Sections',
        paragraphs: [
          'Standard dental X-rays flatten three-dimensional anatomy onto a two-dimensional film or sensor. For many everyday assessments—such as checking between teeth for cavities—2D imaging provides clear information with minimal radiation.',
          'However, overlapping roots, subtle bone contours, or nerve pathways can be difficult to gauge in depth on a flat image. Cone Beam Computed Tomography (CBCT) captures a focused cone-shaped scan that reconstructs axial, sagittal, and coronal slices.',
        ],
      },
      {
        heading: 'Selected Strictly by Clinical Necessity',
        paragraphs: [
          'Responsible medical imaging follows the principle of keeping radiation exposure as low as reasonably achievable. CBCT is advised only when three-dimensional visualization directly informs diagnosis, endodontic retreatment, surgical safety, or implant placement.',
        ],
      },
    ],
    questionsForConsultation: [
      'What specific clinical question will this 3D scan help answer?',
      'Can a smaller limited-field scan be used rather than a full-jaw scan?',
    ],
    clinicalReview: pendingArticleReview,
  },
  {
    slug: 'what-is-an-intraoral-scanner',
    title: 'What Is an Intraoral Scanner?',
    tamilSummaryTitle: 'இன்ட்ராஓரல் ஸ்கேனர் (டிஜிட்டல் பல் அளவு) என்றால் என்ன?',
    category: 'Digital Dentistry',
    tamilCategory: 'டிஜிட்டல் ஸ்கேனிங்',
    readingTimeMinutes: 3,
    excerpt:
      'Replacing putty impression trays with gentle optical light capture for clearer diagnostics and restorative communication.',
    shortExcerpt:
      'Optical 3D surface impressions without conventional putty trays.',
    tamilExcerpt:
      'அச்சு மாவு இல்லாமல் ஒளி கேமரா மூலம் துல்லியமான பல் அளவு எடுக்கும் முறை.',
    keyTakeaways: [
      'An intraoral scanner uses a compact handheld camera wand to capture thousands of light frames per second.',
      'It builds a three-dimensional digital surface mesh of teeth and gums in real time.',
      'Patients can view their own teeth magnified clearly on screen during consultation.',
    ],
    bodySections: [
      {
        heading: 'Comfort Without Conventional Putty Trays',
        paragraphs: [
          'Many patients remember biting into chilled putty-filled trays that triggered a gag reflex or felt uncomfortable while waiting for the material to set. An optical intraoral scanner avoids impression putty in most restorative and diagnostic situations.',
        ],
      },
      {
        heading: 'From Physical Surface to Digital Model',
        paragraphs: [
          'As the slender tip glides just above the teeth, software stitches overlapping optical snapshots into an accurate 3D color model. This digital record helps clinicians inspect wear facets, gum margins, and bite contact—and supports clean communication with dental laboratories for crowns or surgical guides.',
        ],
      },
    ],
    questionsForConsultation: [
      'Can we review my digital scan together on screen to understand tooth wear or crown fit?',
    ],
    clinicalReview: pendingArticleReview,
  },
  {
    slug: 'why-tooth-preservation-matters',
    title: 'Why Tooth Preservation Matters',
    tamilSummaryTitle: 'இயற்கைப் பற்களைப் பாதுகாப்பது ஏன் முக்கியம்?',
    category: 'Conservative Dentistry',
    tamilCategory: 'பல் பாதுகாப்பு',
    readingTimeMinutes: 4,
    excerpt:
      'Why preserving healthy natural enamel, dentin, and tooth roots supports long-term chewing comfort and jawbone stability.',
    shortExcerpt:
      'How conserving natural enamel and roots maintains lifelong chewing balance.',
    tamilExcerpt:
      'ஆரோக்கியமான இயற்கைப் பற்களையும் வேர்களையும் காப்பது வாழ்நாள் மெல்லும் நலனுக்கு ஏன் அவசியம்.',
    keyTakeaways: [
      'Natural teeth have a microscopic periodontal ligament that senses biting pressure delicately.',
      'Early intervention preserves structural tooth walls and keeps dental care simpler over decades.',
      'Tooth preservation guides decisions across fillings, inlays, crowns, and endodontics.',
    ],
    bodySections: [
      {
        heading: 'Built-In Biological Shock Absorption',
        paragraphs: [
          'A natural tooth does not fuse stiffly into bone—it is suspended by the periodontal ligament, a resilient cushion containing sensory nerves that tell your jaw exactly how firmly you are chewing.',
          'Retaining healthy roots preserves both this natural proprioception and the gentle stimulation that keeps surrounding jawbone volume stable.',
        ],
      },
      {
        heading: 'Conservative Stepping Stones',
        paragraphs: [
          'Preservation begins with routine preventive hygiene and small conservative restorations, progresses to protective onlays or endodontics when deeper care is required, and helps avoid premature extractions whenever a tooth has sound structural footing.',
        ],
      },
    ],
    questionsForConsultation: [
      'How much healthy natural tooth structure remains, and what option preserves the most of it?',
    ],
    clinicalReview: pendingArticleReview,
  },
  {
    slug: 'understanding-sterilization-in-a-dental-practice',
    title: 'Understanding Sterilization in a Dental Practice',
    tamilSummaryTitle: 'பல் மருத்துவமனையில் கிருமி நீக்க முறைகள்',
    category: 'Patient Safety',
    tamilCategory: 'நோயாளர் பாதுகாப்பு',
    readingTimeMinutes: 4,
    excerpt:
      'An educational walkthrough of how dental instruments are cleaned, packaged, sterilized, and tracked between patient appointments.',
    shortExcerpt:
      'Step-by-step instrument cleaning, pouching, and steam autoclave protocols.',
    tamilExcerpt:
      'மருத்துவக் கருவிகள் எவ்வாறு சுத்தப்படுத்தப்பட்டு சீல் செய்யப்பட்டு கிருமி நீக்கம் செய்யப்படுகின்றன.',
    keyTakeaways: [
      'Effective infection control follows a sequential multi-stage workflow—cleaning, packaging, sterilization, and safe storage.',
      'Single-use items are discarded safely after one patient, while reusable instruments undergo heat sterilization.',
      'Transparent clinical hygiene supports patient confidence without making unrealistic zero-risk claims.',
    ],
    bodySections: [
      {
        heading: 'The Multi-Step Instrument Reprocessing Cycle',
        paragraphs: [
          'Sterilization begins well before instruments enter a steam autoclave. Used instruments first undergo thorough pre-cleaning and ultrasonic debris removal, followed by rinsing, drying, and inspection.',
          'Clean instruments are sealed inside individual sterile-indicator pouches before steam sterilization under controlled temperature and pressure.',
        ],
      },
      {
        heading: 'Surface Hygiene & Clinical Discipline',
        paragraphs: [
          'Alongside instrument sterilization, clinical staff sanitize operatory contact surfaces, utilize protective barriers, and discard disposable items strictly after each patient. While responsible healthcare never claims zero risk, consistent adherence to validated protocols minimizes cross-contamination risk.',
        ],
      },
    ],
    questionsForConsultation: [
      'Patients are always welcome to ask our clinical team about instrument sterilization and operatory preparation.',
    ],
    clinicalReview: pendingArticleReview,
  },
  {
    slug: 'preparing-for-a-dental-consultation',
    title: 'Preparing for a Dental Consultation',
    tamilSummaryTitle: 'பல் மருத்துவ ஆலோசனைக்குத் தயாராவது எப்படி?',
    category: 'Patient Guidance',
    tamilCategory: 'நோயாளர் வழிகாட்டி',
    readingTimeMinutes: 3,
    excerpt:
      'Simple steps before visiting Bellie Dental Clinic in Coimbatore so your first appointment is calm, clear, and productive.',
    shortExcerpt:
      'What to bring so your initial dental visit stays calm, clear, and unhurried.',
    tamilExcerpt:
      'முதல் சந்திப்பு அமைதியாகவும் பயனுள்ளதாகவும் இருக்க மருத்துவமனைக்குக் கொண்டுவர வேண்டிய விவரங்கள்.',
    keyTakeaways: [
      'Bring a current list of prescription medications, allergies, and medical conditions such as diabetes or blood thinners.',
      'Carry any recent dental X-rays or CBCT CDs/links if you already have them.',
      'Note down specific questions or symptoms (what triggers sensitivity, when it began) ahead of time.',
    ],
    bodySections: [
      {
        heading: 'Helpful Medical Information to Share',
        paragraphs: [
          'Your mouth connects closely with your overall health. Sharing accurate details about blood pressure, diabetes, heart conditions, pregnancy, or medications—particularly anticoagulants or bone-health drugs—helps Dr. Vishnu plan dental procedures safely.',
        ],
      },
      {
        heading: 'Making Space for Questions',
        paragraphs: [
          'Many visitors—especially elderly patients accompanied by family members—find it helpful to write down two or three questions beforehand. Our consultation flow prioritizes unhurried explanation before any decision is made.',
        ],
      },
    ],
    questionsForConsultation: [
      'Do my current medications require any precautions prior to dental care?',
      'Which options can be addressed calmly in stages?',
    ],
    clinicalReview: pendingArticleReview,
  },
] as const;

export function getArticleBySlug(slug: string): EducationalArticle | undefined {
  return educationalArticles.find((article) => article.slug === slug);
}
