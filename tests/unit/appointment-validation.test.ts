import { describe, expect, it } from 'vitest';
import {
  appointmentInquirySchema,
  getTodayIsoDate,
} from '@/lib/validation/appointment';

describe('Appointment Inquiry Zod Schema', () => {
  it('accepts valid minimal inquiry input', () => {
    const res = appointmentInquirySchema.safeParse({
      name: 'Meenakshi Sundaram',
      contactNumber: '+91 98422 12345',
      email: '',
      preferredDate: getTodayIsoDate(),
      preferredTimePeriod: 'morning',
      consentToContact: true,
      website: '',
    });
    expect(res.success).toBe(true);
  });

  it('rejects short phone numbers, missing consent, and past dates', () => {
    const res = appointmentInquirySchema.safeParse({
      name: 'A',
      contactNumber: '12345',
      preferredDate: '2020-01-01',
      preferredTimePeriod: 'evening',
      consentToContact: false,
      website: '',
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      const fields = res.error.issues.map((i) => String(i.path[0]));
      expect(fields).toContain('name');
      expect(fields).toContain('contactNumber');
      expect(fields).toContain('preferredDate');
      expect(fields).toContain('consentToContact');
    }
  });

  it('rejects automated honeypot spam payloads', () => {
    const res = appointmentInquirySchema.safeParse({
      name: 'Spam Bot',
      contactNumber: '9876543210',
      preferredDate: getTodayIsoDate(),
      preferredTimePeriod: 'either',
      consentToContact: true,
      website: 'https://spam.example.com',
    });
    expect(res.success).toBe(false);
  });
});
