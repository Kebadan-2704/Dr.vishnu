import { describe, expect, it } from 'vitest';
import {
  appointmentInquirySchema,
  createAppointmentInquirySchema,
  getTodayIsoDate,
} from '@/lib/validation/appointment';

describe('Appointment Inquiry Zod Schema', () => {
  it('accepts valid inquiry input with optional blank date for rapid callbacks', () => {
    const res = appointmentInquirySchema.safeParse({
      name: 'Meenakshi Sundaram',
      contactNumber: '+91 98422 12345',
      email: '',
      preferredDate: '',
      preferredTimePeriod: 'morning',
      consentToContact: true,
      website: '',
    });
    expect(res.success).toBe(true);
  });

  it('accepts explicit upcoming consultation date and normalizes output', () => {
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

  it('rejects short phone numbers, missing consent, angle brackets, and past dates', () => {
    const res = appointmentInquirySchema.safeParse({
      name: '<script>alert(1)</script>',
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

  it('produces Tamil validation messages when locale schema is set to ta', () => {
    const taSchema = createAppointmentInquirySchema('ta');
    const res = taSchema.safeParse({
      name: 'X',
      contactNumber: '123',
      preferredDate: '',
      preferredTimePeriod: 'morning',
      consentToContact: false,
      website: '',
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      const messages = res.error.issues.map((i) => i.message).join(' ');
      expect(messages).toContain('உங்கள் முழுப் பெயரை உள்ளிடவும்');
      expect(messages).toContain('சரியான தொடர்புத் தொலைபேசி');
    }
  });
});
