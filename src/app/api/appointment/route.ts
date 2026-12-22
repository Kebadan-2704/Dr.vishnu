import { randomUUID } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { isAppointmentDeliveryConfigured } from '@/config/features';
import { checkRateLimit } from '@/lib/security/rate-limit';
import { appointmentInquirySchema } from '@/lib/validation/appointment';

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: NextRequest) {
  const rateLimit = checkRateLimit(getClientIp(request), 5, 10 * 60 * 1000);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        status: 'RATE_LIMITED',
        message:
          'Too many appointment requests from this connection. Please wait a few minutes before trying again.',
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        status: 'INVALID_JSON',
        message: 'Invalid request payload.',
      },
      { status: 400 }
    );
  }

  const parsed = appointmentInquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    // Return clean 400 without reflecting sensitive input values
    return NextResponse.json(
      {
        ok: false,
        status: 'VALIDATION_ERROR',
        message: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honest integration check: NEVER simulate production submission when delivery
  // channel credentials (webhook or transactional email) are unconfigured.
  if (!isAppointmentDeliveryConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        status: 'PENDING_BACKEND_INTEGRATION',
        validated: true,
        message:
          'Your inquiry passed validation, however the clinic’s automated reception delivery channel is currently pending final server credentials. Please use the verified clinic contact options once published, or visit Bellie Dental Clinic directly in R.S. Puram.',
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const referenceId = `BDC-${randomUUID().slice(0, 8).toUpperCase()}`;
  const provider = process.env.APPOINTMENT_DELIVERY_PROVIDER;

  try {
    if (provider === 'webhook' && process.env.APPOINTMENT_WEBHOOK_URL) {
      const res = await fetch(process.env.APPOINTMENT_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.APPOINTMENT_WEBHOOK_SECRET
            ? { 'x-clinic-webhook-secret': process.env.APPOINTMENT_WEBHOOK_SECRET }
            : {}),
        },
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          name: data.name,
          contactNumber: data.contactNumber,
          email: data.email || null,
          preferredDate: data.preferredDate,
          preferredTimePeriod: data.preferredTimePeriod,
          topic: data.topic,
          preferredLanguage: data.preferredLanguage,
          consentToContact: data.consentToContact,
        }),
      });

      if (!res.ok) {
        throw new Error(`Webhook delivery returned status ${res.status}`);
      }
    } else if (provider === 'resend' && process.env.RESEND_API_KEY) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.APPOINTMENT_FROM_EMAIL,
          to: [process.env.APPOINTMENT_TO_EMAIL],
          subject: `New Appointment Inquiry [${referenceId}] — ${data.preferredDate}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${data.name}`,
            `Contact Number: ${data.contactNumber}`,
            `Email: ${data.email || 'Not provided'}`,
            `Preferred Date: ${data.preferredDate}`,
            `Preferred Session: ${data.preferredTimePeriod}`,
            `Topic: ${data.topic}`,
            `Preferred Language: ${data.preferredLanguage}`,
            `Consent to Contact: ${data.consentToContact ? 'Confirmed' : 'No'}`,
          ].join('\n'),
        }),
      });

      if (!res.ok) {
        throw new Error(`Resend API returned status ${res.status}`);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        status: 'RECEIVED_PENDING_CONFIRMATION',
        referenceId,
        message:
          'Your inquiry has been delivered to clinic reception. Note: submitting this form does not confirm an appointment; staff will contact you directly to confirm a consultation time.',
      },
      { status: 202 }
    );
  } catch {
    // Never log PII in error output
    return NextResponse.json(
      {
        ok: false,
        status: 'DELIVERY_UNAVAILABLE',
        message:
          'We could not deliver your request right now. Please try again later or reach Bellie Dental Clinic directly.',
      },
      { status: 502 }
    );
  }
}
