import { z } from 'zod';

export const preferredTimePeriodOptions = [
  { value: 'morning', label: 'Morning session (around 10 AM – 2 PM, subject to clinic hours)' },
  { value: 'evening', label: 'Evening session (around 5 PM – 8 PM, subject to clinic hours)' },
  { value: 'either', label: 'Flexible / Either session' },
] as const;

export const inquiryTopicOptions = [
  { value: 'general-consultation', label: 'General Dental Consultation' },
  { value: 'tooth-pain-root-canal', label: 'Tooth Sensitivity / Root Canal Enquiry' },
  { value: 'restorative-review', label: 'Crown, Filling or Restorative Review' },
  { value: 'implant-discussion', label: 'Dental Implant Consultation' },
  { value: 'digital-imaging-query', label: 'CBCT / Digital Scan Enquiry' },
  { value: 'follow-up', label: 'Follow-up Visit' },
] as const;

export function getTodayIsoDate(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export const appointmentInquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  contactNumber: z
    .string()
    .trim()
    .regex(
      /^[+]?[0-9\s\-()]{8,18}$/,
      'Please enter a valid contact phone number (8 to 18 digits).'
    )
    .refine(
      (val) => val.replace(/\D/g, '').length >= 10,
      'Please include at least 10 digits so the clinic reception can reach you.'
    ),
  email: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      'Please enter a valid email address or leave this field blank.'
    ),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please choose a preferred consultation date.')
    .refine((val) => val >= getTodayIsoDate(), 'Please choose today or an upcoming date.'),
  preferredTimePeriod: z.enum(['morning', 'evening', 'either'], {
    error: 'Please select a preferred consultation time period.',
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
    .boolean()
    .refine(
      (val) => val === true,
      'Please confirm consent for Bellie Dental Clinic staff to contact you regarding this inquiry.'
    ),
  // Honeypot anti-spam trap — legitimate human users keep this empty
  website: z.string().max(0, 'Automated submission rejected.').optional().default(''),
});

export type AppointmentInquiryInput = z.input<typeof appointmentInquirySchema>;
export type AppointmentInquiryValues = z.output<typeof appointmentInquirySchema>;
