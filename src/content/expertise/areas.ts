import type { ClinicalReviewMeta } from '@/types/governance';

export interface ExpertiseArea {
  readonly slug:
    | 'root-canal-treatment'
    | 'conservative-dentistry'
    | 'dental-implants'
    | 'digital-dentistry'
    | 'restorative-dentistry';
  readonly title: string;
  readonly tamilTitle: string;
  readonly shortLabel: string;
  readonly tamilShortLabel: string;
  readonly summary: string;
  readonly tamilSummary: string;
  readonly editorialLead: string;
  readonly tamilEditorialLead: string;
  readonly clinicalConsiderations: readonly string[];
  readonly digitalIntegration: string;
  readonly tamilDigitalIntegration: string;
  readonly recoveryAndFollowUp: string;
  readonly nonDiagnosticDisclaimer: string;
  readonly relatedArticleSlug: string;
  readonly clinicalReview: ClinicalReviewMeta;
  readonly featured?: boolean;
}

const pendingReviewMeta: ClinicalReviewMeta = {
  reviewStatus: 'PENDING_CLINICAL_REVIEW',
  reviewerLabel: 'Patient Education Reference — Individualized care follows clinical consultation',
  lastReviewedDate: null,
  note: 'Prepared to help patients understand treatment principles clearly before an in-person evaluation with Dr. Vishnu.',
};

const standardDisclaimer =
  'This educational summary provides general information about dental concepts and does not diagnose any condition or prescribe treatment. A direct clinical examination is essential to evaluate what is appropriate for your tooth or oral health.';

export const expertiseAreas: readonly ExpertiseArea[] = [
  {
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment & Endodontics',
    tamilTitle: 'வேர் சிகிச்சை (Root Canal Treatment)',
    shortLabel: 'Endodontics',
    tamilShortLabel: 'வேர் சிகிச்சை',
    featured: true,
    summary:
      'Careful cleaning, shaping, disinfection, and sealing of internal root canal spaces aimed at relieving deep dental infection while retaining your natural tooth.',
    tamilSummary:
      'பல்லின் உட்புற வேர் குழாய்களைக் கவனமாகச் சுத்தம் செய்து, கிருமி நீக்கி அடைப்பதன் மூலம் இயற்கைப் பல்லைப் பாதுகாக்கும் சிகிச்சை.',
    editorialLead:
      'Preserving a natural tooth whenever clinically sound supports natural biting mechanics, jawbone stability, and adjacent tooth alignment. Endodontic care focuses on the delicate internal pulp chamber and microscopic root canal network beneath the outer enamel and dentin.',
    tamilEditorialLead:
      'இயற்கைப் பல்லைப் பாதுகாப்பது இயல்பான மெல்லும் திறனையும் தாடை எலும்பின் வலிமையையும் காக்க உதவும். பல்லின் எனாமல் மற்றும் டென்டினுக்கு அடியில் உள்ள நுண்ணிய வேர் அமைப்பை மையப்படுத்தி இச்சிகிச்சை அளிக்கப்படுகிறது.',
    clinicalConsiderations: [
      'Indicated when deep decay, cracks, repeated dental procedures, or trauma inflame or infect the dental pulp.',
      'Evaluation involves vitality testing, clinical examination, and targeted radiographs—with selective 3D CBCT imaging reserved for complex canal anatomy or retreatment assessments.',
      'Teeth that undergo root canal therapy often require a protective crown or bonded restoration afterward to guard against fracture.',
    ],
    digitalIntegration:
      'Where anatomy is intricate—such as curved roots, calcified canals, or previously treated teeth—3D CBCT slices help visualize root curvature and surrounding bone structures prior to clinical intervention.',
    tamilDigitalIntegration:
      'வளைந்த வேர்கள் அல்லது சிக்கலான வேர் அமைப்புகளைப் புரிந்துகொள்ளத் தேவைப்படும்போது 3D CBCT படங்கள் உதவுகின்றன.',
    recoveryAndFollowUp:
      'Mild chewing tenderness can occur temporarily as surrounding tissues settle. Follow-up restoration of the tooth surface is critical to protect the root seal over the long term.',
    nonDiagnosticDisclaimer: standardDisclaimer,
    relatedArticleSlug: 'understanding-root-canal-treatment',
    clinicalReview: pendingReviewMeta,
  },
  {
    slug: 'conservative-dentistry',
    title: 'Conservative Dentistry & Tooth Preservation',
    tamilTitle: 'பல் பாதுகாப்பு சிகிச்சை (Conservative Dentistry)',
    shortLabel: 'Conservative Care',
    tamilShortLabel: 'பல் பாதுகாப்பு',
    summary:
      'Preventive and minimally invasive restorative strategies designed to treat early decay or structural wear while conserving healthy natural enamel and dentin.',
    tamilSummary:
      'ஆரம்பநிலை சொத்தை மற்றும் தேய்மானத்தைக் குறைந்தபட்ச தலையீட்டுடன் சரிசெய்து ஆரோக்கியமான பல்லைப் பாதுகாக்கும் சிகிச்சை.',
    editorialLead:
      'No artificial material fully replicates healthy natural tooth structure. Conservative dentistry prioritizes early detection, selective removal of compromised tissue, and adhesive biomaterials that reinforce remaining enamel and dentin.',
    tamilEditorialLead:
      'ஆரோக்கியமான இயற்கைப் பல் அமைப்பிற்கு இணையான செயற்கைப் பொருள் இல்லை. ஆரம்பகாலக் கண்டறிதலும் இயற்கைப் பல்லைப் பாதுகாக்கும் நுண்ணிய நிரப்புதல் முறைகளுமே இதன் அடிப்படை.',
    clinicalConsiderations: [
      'Focuses on treating cavities, enamel defects, and localized wear before deeper pulp involvement develops.',
      'Adhesive composite restorations and conservative inlays/onlays bond directly to remaining tooth walls.',
      'Regular preventive checkups help identify structural cracks or margin breakdown early.',
    ],
    digitalIntegration:
      'Optical intraoral scanning supports accurate digital documentation of tooth wear over time and enables precise fit when indirect ceramic or composite onlays are planned.',
    tamilDigitalIntegration:
      'காலப்போக்கில் ஏற்படும் பல் தேய்மானத்தை ஆவணப்படுத்தவும் துல்லியமான பல் சீரமைப்பு செய்யவும் டிஜிட்டல் ஸ்கேனிங் உதவுகிறது.',
    recoveryAndFollowUp:
      'Most conservative restorations settle quickly with routine brushing, interdental hygiene, and periodic clinical review of restoration margins.',
    nonDiagnosticDisclaimer: standardDisclaimer,
    relatedArticleSlug: 'why-tooth-preservation-matters',
    clinicalReview: pendingReviewMeta,
  },
  {
    slug: 'dental-implants',
    title: 'Dental Implants & Guided Placement',
    tamilTitle: 'பல் இம்பிளான்ட் சிகிச்சை (Dental Implants)',
    shortLabel: 'Implant Dentistry',
    tamilShortLabel: 'இம்பிளான்ட்',
    summary:
      'Structured assessment and placement of biocompatible root-form fixtures designed to support replacement crowns or bridges when a tooth cannot be saved.',
    tamilSummary:
      'இயற்கைப் பல்லைக் காக்க முடியாத சூழலில், தாடை எலும்பில் பாதுகாப்பாகப் பொருத்தப்படும் செயற்கை வேர் மற்றும் கிரீட அமைப்பு.',
    editorialLead:
      'When a natural tooth is missing or beyond predictable repair, dental implants offer a fixed replacement foundation anchored within the jawbone. Thoughtful preoperative planning examines bone volume, gum health, bite forces, and medical history together.',
    tamilEditorialLead:
      'இயற்கைப் பல் இல்லாத இடத்தில் தாடை எலும்பின் அளவு, ஈறு ஆரோக்கியம் மற்றும் மருத்துவ வரலாற்றை முழுமையாக ஆய்வு செய்து திட்டமிடப்படும் நிலையான மாற்றுத் தீர்வு.',
    clinicalConsiderations: [
      'Careful evaluation checks general health factors, bone density, sinus or nerve proximity, and oral hygiene stability before recommending an implant.',
      'An implant system comprises three primary elements: the titanium or biocompatible fixture in bone, an abutment connector, and the custom prosthetic crown.',
      'Healing timeframes vary individually depending on bone quality and whether grafting or immediate stabilization is clinically appropriate.',
    ],
    digitalIntegration:
      'Combining CBCT bone volume mapping with intraoral surface scans allows virtual three-dimensional positioning and fabrication of custom surgical guides when indicated.',
    tamilDigitalIntegration:
      'CBCT எலும்பு அளவுப் படங்களையும் டிஜிட்டல் ஸ்கேனையும் இணைத்து 3D வழிகாட்டப்பட்ட அறுவை சிகிச்சை திட்டமிடப்படுகிறது.',
    recoveryAndFollowUp:
      'Long-term implant stability depends on disciplined home oral hygiene and scheduled professional maintenance visits.',
    nonDiagnosticDisclaimer: standardDisclaimer,
    relatedArticleSlug: 'when-is-a-dental-implant-considered',
    clinicalReview: pendingReviewMeta,
  },
  {
    slug: 'restorative-dentistry',
    title: 'Restorative Dentistry',
    tamilTitle: 'பல் சீரமைப்பு மற்றும் கிரீடங்கள் (Restorative Dentistry)',
    shortLabel: 'Restorative Care',
    tamilShortLabel: 'சீரமைப்பு',
    summary:
      'Rebuilding damaged, fractured, or missing teeth through crowns, bridges, inlays, and functional prosthetics aimed at comfortable chewing and balanced occlusion.',
    tamilSummary:
      'சேதமடைந்த அல்லது இழந்த பற்களை கிரீடங்கள் மற்றும் பாலங்கள் மூலம் இயல்பான கடிப்புத் திறனுடன் சீரமைத்தல்.',
    editorialLead:
      'Teeth endure considerable daily chewing forces. Restorative dentistry addresses worn, broken, root-treated, or missing teeth with restorations shaped to harmonize with your natural bite and surrounding gingival tissues.',
    tamilEditorialLead:
      'தினசரி மெல்லும் அழுத்தத்தைத் தாங்கும் வகையில், உடைந்த அல்லது வேர் சிகிச்சை செய்த பற்களை இயற்கைக் கடிப்பு சமநிலையுடன் மீட்டமைத்தல்.',
    clinicalConsiderations: [
      'Covers single-tooth protective crowns, multi-unit bridges, and removable partial or complete prostheses depending on clinical assessment.',
      'Material selection balances structural strength, conservative tooth preparation, and natural appearance.',
      'Occlusal (bite) balance is assessed carefully to reduce uneven strain on restored teeth and jaw joints.',
    ],
    digitalIntegration:
      'Digital impressions eliminate conventional messy impression trays in many cases and support clean laboratory communication for accurate marginal fit.',
    tamilDigitalIntegration:
      'டிஜிட்டல் பல் அளவு எடுத்தல் மூலம் துல்லியமான விளிம்புப் பொருத்தத்துடன் கிரீடங்கள் வடிவமைக்கப்படுகின்றன.',
    recoveryAndFollowUp:
      'Patients receive guidance on flossing around crowns or bridges and return for periodic bite and margin inspections.',
    nonDiagnosticDisclaimer: standardDisclaimer,
    relatedArticleSlug: 'why-tooth-preservation-matters',
    clinicalReview: pendingReviewMeta,
  },
  {
    slug: 'digital-dentistry',
    title: 'Digital Dentistry & Diagnostic Planning',
    tamilTitle: 'டிஜிட்டல் பல் மருத்துவம் (Digital Dentistry)',
    shortLabel: 'Digital Workflows',
    tamilShortLabel: 'டிஜிட்டல் முறை',
    summary:
      'Integrating CBCT imaging, optical intraoral scanning, and digital planning software so clinical decisions are clearer, collaborative, and grounded in anatomical data.',
    tamilSummary:
      'CBCT ஸ்கேன், டிஜிட்டல் ஸ்கேனர் மற்றும் திட்டமிடல் மென்பொருள் மூலம் தெளிவான, துல்லியமான பல் மருத்துவ முடிவுகள்.',
    editorialLead:
      'Digital tools are most valuable when they help both clinician and patient see clearly. Rather than rushing straight into treatment, digital records allow measured evaluation and side-by-side explanation.',
    tamilEditorialLead:
      'டிஜிட்டல் கருவிகள் மருத்துவருக்கும் நோயாளிக்கும் பல்லின் நிலையைத் தெளிவாகப் புரிந்துகொள்ளவும், கலந்துரையாடி முடிவெடுக்கவும் உதவுகின்றன.',
    clinicalConsiderations: [
      'CBCT imaging provides three-dimensional cross-sectional views when clinically justified, complementing—not automatically replacing—conventional 2D dental X-rays.',
      'Optical intraoral scanners capture surface geometry in seconds without conventional alginate or silicone putty impressions.',
      'Digital workflows support guided implant positioning, restorative design, and visual patient education.',
    ],
    digitalIntegration:
      'Digital datasets can be overlaid to inspect root anatomy, bone contours, and restorative clearances cleanly before any physical procedure begins.',
    tamilDigitalIntegration:
      'சிகிச்சை தொடங்குவதற்கு முன்பே வேர் மற்றும் எலும்பு அமைப்பைத் திரையில் முழுமையாக மதிப்பீடு செய்ய உதவுகிறது.',
    recoveryAndFollowUp:
      'Baseline digital scans also serve as an objective reference record during future routine dental visits.',
    nonDiagnosticDisclaimer: standardDisclaimer,
    relatedArticleSlug: 'what-is-cbct-imaging',
    clinicalReview: pendingReviewMeta,
  },
] as const;

export function getExpertiseBySlug(slug: string): ExpertiseArea | undefined {
  return expertiseAreas.find((item) => item.slug === slug);
}
