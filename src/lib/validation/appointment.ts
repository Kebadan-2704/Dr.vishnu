import { z } from 'zod';
import type { SupportedLocale } from '@/types/governance';

// Disable Zod v4 eval-based JIT so strict CSP policies without 'unsafe-eval'
// produce zero DevTools security telemetry warnings.
z.config({ jitless: true });

export const preferredTimePeriodOptions = [
  {
    value: 'morning',
    label: 'Morning session (confirmed with reception)',
    tamilLabel: 'காலை நேரம் (வரவேற்பு உறுதிப்படுத்தலின்படி)',
  },
  {
    value: 'evening',
    label: 'Evening session (confirmed with reception)',
    tamilLabel: 'மாலை நேரம் (வரவேற்பு உறுதிப்படுத்தலின்படி)',
  },
  {
    value: 'either',
    label: 'Flexible / Either session',
    tamilLabel: 'எந்த நேரமும் வசதியானது',
  },
] as const;

export const inquiryTopicOptions = [
  {
    value: 'general-consultation',
    label: 'General Consultation & Check-up',
    tamilLabel: 'பொதுப் பல் மருத்துவ ஆலோசனை',
  },
  {
    value: 'tooth-pain-root-canal',
    label: 'Tooth Sensitivity / Root Canal',
    tamilLabel: 'பல் வலி / வேர் சிகிச்சை ஆலோசனை',
  },
  {
    value: 'restorative-review',
    label: 'Crown, Filling or Restorative',
    tamilLabel: 'கிரீடம் / நிரப்புதல் / சீரமைப்பு',
  },
  {
    value: 'implant-discussion',
    label: 'Dental Implant Consultation',
    tamilLabel: 'பல் இம்பிளான்ட் ஆலோசனை',
  },
  {
    value: 'digital-imaging-query',
    label: 'CBCT / Digital Scan Enquiry',
    tamilLabel: 'CBCT / டிஜிட்டல் ஸ்கேன் விவரம்',
  },
  {
    value: 'follow-up',
    label: 'Follow-up Visit',
    tamilLabel: 'தொடர் மறுஆய்வு சந்திப்பு',
  },
] as const;

export function getTodayIsoDate(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

interface ValidationMessages {
  readonly nameMin: string;
  readonly nameMax: string;
  readonly nameBrackets: string;
  readonly phoneRegex: string;
  readonly phoneMinDigits: string;
  readonly emailInvalid: string;
  readonly dateFormat: string;
  readonly datePast: string;
  readonly timePeriodRequired: string;
  readonly consentRequired: string;
  readonly honeypotRejected: string;
}

const VALIDATION_MESSAGES: Record<SupportedLocale, ValidationMessages> = {
  en: {
    nameMin: 'Please enter your full name (at least 2 characters).',
    nameMax: 'Name must be 100 characters or fewer.',
    nameBrackets: 'Please avoid bracket characters (< or >) in the name field.',
    phoneRegex: 'Please enter a valid contact phone number (8 to 18 digits).',
    phoneMinDigits:
      'Please include at least 10 digits so the clinic reception can reach you.',
    emailInvalid: 'Please enter a valid email address or leave this field blank.',
    dateFormat:
      'Please choose a valid consultation date or leave blank for earliest callback.',
    datePast: 'Please choose today or an upcoming date.',
    timePeriodRequired: 'Please select a preferred consultation time period.',
    consentRequired:
      'Please confirm consent for Bellie Dental Clinic staff to contact you regarding this inquiry.',
    honeypotRejected: 'Automated submission rejected.',
  },
  ta: {
    nameMin: 'உங்கள் முழுப் பெயரை உள்ளிடவும் (குறைந்தது 2 எழுத்துகள்).',
    nameMax: 'பெயர் 100 எழுத்துகளுக்கு மிகாமல் இருக்க வேண்டும்.',
    nameBrackets: 'பெயர் பகுதியில் < அல்லது > குறியீடுகளைத் தவிர்க்கவும்.',
    phoneRegex: 'சரியான தொடர்புத் தொலைபேசி எண்ணை உள்ளிடவும் (8 முதல் 18 இலக்கங்கள்).',
    phoneMinDigits:
      'கிளினிக் வரவேற்பறை உங்களை அழைக்கக் குறைந்தது 10 இலக்க எண்ணை உள்ளிடவும்.',
    emailInvalid: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும் அல்லது காலியாக விடவும்.',
    dateFormat:
      'சரியான ஆலோசனைத் தேதியைத் தேர்வு செய்யவும் அல்லது காலியாக விடவும்.',
    datePast: 'இன்று அல்லது வரும் தேதியைத் தேர்வு செய்யவும்.',
    timePeriodRequired: 'விரும்பும் ஆலோசனை நேரத்தைத் தேர்வு செய்யவும்.',
    consentRequired:
      'நேர முன்பதிவு தொடர்பாக கிளினிக் ஊழியர்கள் உங்களைத் தொடர்பு கொள்ள சம்மதத்தை உறுதிப்படுத்தவும்.',
    honeypotRejected: 'தானியங்கிப் பதிவு நிராகரிக்கப்பட்டது.',
  },
};

export function createAppointmentInquirySchema(locale: SupportedLocale = 'en') {
  const msg = VALIDATION_MESSAGES[locale];

  return z.object({
    name: z
      .string({ error: msg.nameMin })
      .trim()
      .min(2, msg.nameMin)
      .max(100, msg.nameMax)
      .refine((val) => !/[<>]/.test(val), msg.nameBrackets),
    contactNumber: z
      .string({ error: msg.phoneRegex })
      .trim()
      .regex(/^[+]?[0-9\s\-()]{8,18}$/, msg.phoneRegex)
      .refine((val) => val.replace(/\D/g, '').length >= 10, msg.phoneMinDigits),
    email: z
      .string({ error: msg.emailInvalid })
      .trim()
      .optional()
      .refine(
        (val) => !val || (!/[<>]/.test(val) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)),
        msg.emailInvalid
      ),
    preferredDate: z
      .string({ error: msg.dateFormat })
      .trim()
      .optional()
      .default('')
      .refine(
        (val) => !val || /^\d{4}-\d{2}-\d{2}$/.test(val),
        msg.dateFormat
      )
      .refine((val) => !val || val >= getTodayIsoDate(), msg.datePast),
    preferredTimePeriod: z.enum(['morning', 'evening', 'either'], {
      error: msg.timePeriodRequired,
    }),
    topic: z
      .enum([
        'general-consultation',
        'tooth-pain-root-canal',
        'restorative-review',
        'implant-discussion',
        'digital-imaging-query',
        'follow-up',
      ])
      .optional()
      .default('general-consultation'),
    preferredLanguage: z.enum(['en', 'ta']).optional().default('en'),
    consentToContact: z
      .boolean({ error: msg.consentRequired })
      .refine((val) => val === true, msg.consentRequired),
    // Honeypot anti-spam trap — legitimate human users keep this empty
    website: z.string().max(0, msg.honeypotRejected).optional().default(''),
  });
}

export const appointmentInquirySchema = createAppointmentInquirySchema('en');

export type AppointmentInquiryInput = z.input<typeof appointmentInquirySchema>;
export type AppointmentInquiryValues = z.output<typeof appointmentInquirySchema>;
