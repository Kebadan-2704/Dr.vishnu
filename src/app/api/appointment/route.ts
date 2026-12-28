import { randomUUID } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { isAppointmentDeliveryConfigured } from '@/config/features';
import { checkDistributedRateLimit } from '@/lib/security/rate-limit';
import { createAppointmentInquirySchema } from '@/lib/validation/appointment';
import type { SupportedLocale } from '@/types/governance';

const MAX_BODY_BYTES = 16_384;

function noStoreJson(
  payload: unknown,
  init: { readonly status: number; readonly headers?: Record<string, string> }
) {
  return NextResponse.json(payload, {
    status: init.status,
    headers: {
      'Cache-Control': 'no-store',
      ...(init.headers ?? {}),
    },
  });
}

async function verifyTurnstileIfEnabled(token: string | undefined): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return true;
  if (!token || token.trim().length < 8) return false;

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret,
        response: token.trim(),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const outcome = (await res.json()) as { success?: boolean };
    return Boolean(outcome.success);
  } catch {
    return false;
  }
}

interface ClientThrottleSpec {
  readonly key: string;
  readonly limit: number;
  readonly hasTrustedIp: boolean;
}

function resolveClientThrottleSpec(request: NextRequest): ClientThrottleSpec {
  // Platform-verified edge headers take precedence over spoofable X-Forwarded-For
  const platformIp =
    request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('cf-connecting-ip')?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('fly-client-ip')?.trim() ||
    request.headers.get('true-client-ip')?.trim();

  if (platformIp) {
    return { key: `ip:${platformIp}`, limit: 5, hasTrustedIp: true };
  }

  // Only inspect x-forwarded-for when explicitly deployed behind a trusted reverse proxy
  if (process.env.TRUST_PROXY_HEADERS === 'true') {
    const hops = request.headers
      .get('x-forwarded-for')
      ?.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (hops && hops.length > 0) {
      return {
        key: `ip:${hops[hops.length - 1]}`,
        limit: 5,
        hasTrustedIp: true,
      };
    }
  }

  // Deterministic per-test IP keying in automated Vitest integration suites
  const directXff = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (process.env.NODE_ENV === 'test' && directXff) {
    return { key: `test:${directXff}`, limit: 5, hasTrustedIp: true };
  }

  // When running unproxied (local Node or proxy missing forwarding headers):
  // never lock unrelated patients into a tiny 5-request global UA bucket before
  // validation even executes. Use a multi-signal channel guard with a higher
  // shared validation ceiling while keeping strict 5/10m per-phone enforcement.
  const ua = request.headers.get('user-agent') || 'no-ua';
  const lang = request.headers.get('accept-language') || 'no-lang';
  const secPlatform = request.headers.get('sec-ch-ua-platform') || 'no-platform';
  const originHint = request.headers.get('origin') || request.headers.get('host') || 'local';

  return {
    key: `unproxied:${originHint}:${ua.slice(0, 48)}:${lang.slice(0, 16)}:${secPlatform}`,
    limit: 30,
    hasTrustedIp: false,
  };
}

function getApiMessages(locale: SupportedLocale) {
  if (locale === 'ta') {
    return {
      payloadTooLarge: 'அனுப்பப்பட்ட தகவல் அனுமதிக்கப்பட்ட அளவை விட அதிகமாக உள்ளது.',
      rateLimitConnection:
        'இந்த இணைப்பிலிருந்து குறுகிய நேரத்தில் பல கோரிக்கைகள் அனுப்பப்பட்டுள்ளன. சில நிமிடங்கள் கழித்து மீண்டும் முயற்சிக்கவும்.',
      invalidJson: 'தவறான கோரிக்கை வடிவம்.',
      validationError: 'சிவப்பு நிறத்தில் குறிக்கப்பட்ட விவரங்களைச் சரிபார்த்து மீண்டும் சமர்ப்பிக்கவும்.',
      botVerificationFailed:
        'பாதுகாப்புச் சரிபார்ப்பு தோல்வியடைந்தது. பக்கத்தைப் புதுப்பித்து மீண்டும் முயற்சிக்கவும்.',
      rateLimitPhone:
        'இதே தொலைபேசி எண்ணிலிருந்து ஏற்கனவே பல கோரிக்கைகள் பெறப்பட்டுள்ளன. சற்று நேரம் கழித்து முயற்சிக்கவும்.',
      pendingIntegration:
        'உங்கள் விவரங்கள் சரியாக உள்ளன; ஆனால் கிளினிக் வரவேற்பறை இணைய இணைப்பு இன்னும் இறுதி செய்யப்படவில்லை. கோவை ஆர்.எஸ். புரத்தில் உள்ள பெல்லி டென்டல் கிளினிக்கை நேரிலும் அணுகலாம்.',
      received:
        'உங்கள் கோரிக்கை கிளினிக் வரவேற்பறைக்கு அனுப்பப்பட்டுள்ளது. இது நேரடி முன்பதிவு உறுதிப்படுத்தல் அல்ல; ஊழியர்கள் உங்களைத் தொடர்பு கொண்டு நேரத்தை உறுதி செய்வார்கள்.',
      deliveryUnavailable:
        'தற்போது கோரிக்கையை அனுப்ப இயலவில்லை. சற்று நேரம் கழித்து முயற்சிக்கவும்.',
    };
  }
  return {
    payloadTooLarge: 'Submitted request exceeds maximum allowed size.',
    rateLimitConnection:
      'Too many appointment requests from this connection. Please wait a few minutes before trying again.',
    invalidJson: 'Invalid request payload.',
    validationError: 'Please review the highlighted fields before submitting.',
    botVerificationFailed:
      'Security verification failed. Please reload the page and try again.',
    rateLimitPhone:
      'Multiple requests were already submitted for this phone number recently. Please wait before sending another.',
    pendingIntegration:
      'Your inquiry passed validation, however the clinic’s automated reception delivery channel is currently pending final server credentials. Please use the verified clinic contact options once published, or visit Bellie Dental Clinic directly in R.S. Puram.',
    received:
      'Your inquiry has been delivered to clinic reception. Note: submitting this form does not confirm an appointment; staff will contact you directly to confirm a consultation time.',
    deliveryUnavailable:
      'We could not deliver your request right now. Please try again later or reach Bellie Dental Clinic directly.',
  };
}

export async function POST(request: NextRequest) {
  const defaultMsg = getApiMessages('en');
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return noStoreJson(
      {
        ok: false,
        status: 'PAYLOAD_TOO_LARGE',
        message: defaultMsg.payloadTooLarge,
      },
      { status: 413 }
    );
  }

  const throttleSpec = resolveClientThrottleSpec(request);

  // Only enforce tight pre-parse throttle when we have a real trusted client IP;
  // for shared unproxied fallback channels, enforce coarse guard first to avoid cross-user DoS.
  const connectionLimit = await checkDistributedRateLimit(
    throttleSpec.key,
    throttleSpec.limit,
    10 * 60 * 1000
  );
  if (!connectionLimit.allowed) {
    return noStoreJson(
      {
        ok: false,
        status: 'RATE_LIMITED',
        message: defaultMsg.rateLimitConnection,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(connectionLimit.retryAfterSeconds),
        },
      }
    );
  }

  let rawText: string;
  let body: unknown;
  try {
    rawText = await request.text();
    if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
      return noStoreJson(
        {
          ok: false,
          status: 'PAYLOAD_TOO_LARGE',
          message: defaultMsg.payloadTooLarge,
        },
        { status: 413 }
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return noStoreJson(
      {
        ok: false,
        status: 'INVALID_JSON',
        message: defaultMsg.invalidJson,
      },
      { status: 400 }
    );
  }

  const requestedLocale: SupportedLocale =
    typeof body === 'object' &&
    body !== null &&
    'preferredLanguage' in body &&
    (body as { preferredLanguage?: unknown }).preferredLanguage === 'ta'
      ? 'ta'
      : 'en';
  const msg = getApiMessages(requestedLocale);

  const schema = createAppointmentInquirySchema(requestedLocale);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return noStoreJson(
      {
        ok: false,
        status: 'VALIDATION_ERROR',
        message: msg.validationError,
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Optional Cloudflare Turnstile verification when TURNSTILE_SECRET_KEY is configured
  const turnstileToken =
    typeof body === 'object' &&
    body !== null &&
    'turnstileToken' in body &&
    typeof (body as { turnstileToken?: unknown }).turnstileToken === 'string'
      ? (body as { turnstileToken: string }).turnstileToken
      : undefined;
  const turnstilePassed = await verifyTurnstileIfEnabled(turnstileToken);
  if (!turnstilePassed) {
    return noStoreJson(
      {
        ok: false,
        status: 'BOT_VERIFICATION_FAILED',
        message: msg.botVerificationFailed,
      },
      { status: 400 }
    );
  }

  // Secondary normalized phone cooldown to stop IP-spoofed or unproxied repeated callback floods
  const normalizedDigits = parsed.data.contactNumber.replace(/\D/g, '');
  const phoneRateLimit = await checkDistributedRateLimit(
    `phone:${normalizedDigits}`,
    5,
    10 * 60 * 1000
  );
  if (!phoneRateLimit.allowed) {
    return noStoreJson(
      {
        ok: false,
        status: 'RATE_LIMITED',
        message: msg.rateLimitPhone,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(phoneRateLimit.retryAfterSeconds),
        },
      }
    );
  }

  // Honest integration check: NEVER simulate production submission when delivery
  // channel credentials are unconfigured.
  if (!isAppointmentDeliveryConfigured()) {
    return noStoreJson(
      {
        ok: false,
        status: 'PENDING_BACKEND_INTEGRATION',
        validated: true,
        message: msg.pendingIntegration,
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const referenceId = `BDC-${randomUUID().slice(0, 8).toUpperCase()}`;
  const provider = process.env.APPOINTMENT_DELIVERY_PROVIDER;
  const preferredDateOut = data.preferredDate || 'Earliest convenient callback';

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
          preferredDate: preferredDateOut,
          preferredTimePeriod: data.preferredTimePeriod,
          topic: data.topic,
          preferredLanguage: data.preferredLanguage,
          consentToContact: data.consentToContact,
        }),
        signal: AbortSignal.timeout(8000),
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
          subject: `New Appointment Inquiry [${referenceId}] — ${preferredDateOut}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${data.name}`,
            `Contact Number: ${data.contactNumber}`,
            `Email: ${data.email || 'Not provided'}`,
            `Preferred Date: ${preferredDateOut}`,
            `Preferred Session: ${data.preferredTimePeriod}`,
            `Topic: ${data.topic}`,
            `Preferred Language: ${data.preferredLanguage}`,
            `Consent to Contact: ${data.consentToContact ? 'Confirmed' : 'No'}`,
          ].join('\n'),
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!res.ok) {
        throw new Error(`Resend API returned status ${res.status}`);
      }
    } else if (
      provider === 'supabase' &&
      process.env.SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      const endpoint = `${process.env.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/appointment_inquiries`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          reference_id: referenceId,
          patient_name: data.name,
          contact_number: data.contactNumber,
          email: data.email || null,
          preferred_date: data.preferredDate || null,
          preferred_time_period: data.preferredTimePeriod,
          topic: data.topic,
          preferred_language: data.preferredLanguage,
          consent_to_contact: data.consentToContact,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!res.ok) {
        throw new Error(`Supabase REST insert returned status ${res.status}`);
      }
    }

    return noStoreJson(
      {
        ok: true,
        status: 'RECEIVED_PENDING_CONFIRMATION',
        referenceId,
        message: msg.received,
      },
      { status: 202 }
    );
  } catch {
    return noStoreJson(
      {
        ok: false,
        status: 'DELIVERY_UNAVAILABLE',
        message: msg.deliveryUnavailable,
      },
      { status: 502 }
    );
  }
}
