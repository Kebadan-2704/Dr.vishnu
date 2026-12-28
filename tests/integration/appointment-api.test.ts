import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/appointment/route';
import { resetRateLimitStore } from '@/lib/security/rate-limit';
import { getTodayIsoDate } from '@/lib/validation/appointment';

function createRequest(
  body: unknown,
  ip = '203.0.113.10',
  ua = 'VitestAgent/1.0'
) {
  return new NextRequest('http://localhost:3000/api/appointment', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
      'user-agent': ua,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('POST /api/appointment', () => {
  beforeEach(() => {
    resetRateLimitStore();
    delete process.env.APPOINTMENT_DELIVERY_PROVIDER;
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.TRUST_PROXY_HEADERS;
    delete process.env.TURNSTILE_SECRET_KEY;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 400 on invalid inputs without echoing submitted PII', async () => {
    const response = await POST(
      createRequest({
        name: 'X',
        contactNumber: '999',
        preferredDate: getTodayIsoDate(),
        preferredTimePeriod: 'morning',
        consentToContact: false,
      })
    );

    expect(response.status).toBe(400);
    const json = await response.json();
    expect(json.ok).toBe(false);
    expect(json.status).toBe('VALIDATION_ERROR');
    expect(JSON.stringify(json)).not.toContain('999');
  });

  it('rejects oversized payloads above 16KB with 413', async () => {
    const huge = JSON.stringify({
      name: 'Raghavan Nair',
      padding: 'x'.repeat(17000),
    });
    const response = await POST(createRequest(huge, '203.0.113.20'));
    expect(response.status).toBe(413);
  });

  it('returns honest 503 pending integration when clinic delivery backend is unconfigured', async () => {
    const response = await POST(
      createRequest({
        name: 'Raghavan Nair',
        contactNumber: '9876543210',
        preferredDate: getTodayIsoDate(),
        preferredTimePeriod: 'morning',
        consentToContact: true,
        website: '',
      })
    );

    expect(response.status).toBe(503);
    const json = await response.json();
    expect(json.ok).toBe(false);
    expect(json.validated).toBe(true);
    expect(json.status).toBe('PENDING_BACKEND_INTEGRATION');
  });

  it('delivers inquiry via configured supabase adapter and returns 202 confirmation reference', async () => {
    process.env.APPOINTMENT_DELIVERY_PROVIDER = 'supabase';
    process.env.SUPABASE_URL = 'https://example.supabase.co';
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-role';

    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(null, { status: 201 }));

    const response = await POST(
      createRequest({
        name: 'Meenakshi Sundaram',
        contactNumber: '9842211223',
        preferredDate: '',
        preferredTimePeriod: 'either',
        consentToContact: true,
        website: '',
      }, '203.0.113.88')
    );

    expect(response.status).toBe(202);
    const json = await response.json();
    expect(json.ok).toBe(true);
    expect(json.status).toBe('RECEIVED_PENDING_CONFIRMATION');
    expect(json.referenceId).toMatch(/^BDC-[A-Z0-9]{8}$/);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('enforces rate limiting per IP AND prevents XFF rotation bypass for identical phone', async () => {
    const validBody = {
      name: 'Raghavan Nair',
      contactNumber: '9876543210',
      preferredDate: getTodayIsoDate(),
      preferredTimePeriod: 'evening',
      consentToContact: true,
      website: '',
    };

    for (let i = 0; i < 5; i++) {
      const res = await POST(createRequest(validBody, '198.51.100.42'));
      expect(res.status).toBe(503);
    }

    const blockedSameIp = await POST(createRequest(validBody, '198.51.100.42'));
    expect(blockedSameIp.status).toBe(429);

    // Even if attacker rotates x-forwarded-for, secondary phone bucket still blocks with 429
    const blockedSpoofedIp = await POST(createRequest(validBody, '198.51.100.99'));
    expect(blockedSpoofedIp.status).toBe(429);
  });

  it('returns localized Tamil validation messages and honors unproxied fallback without premature lockout', async () => {
    const origEnv = process.env.NODE_ENV;
    vi.stubEnv('NODE_ENV', 'production');
    try {
      for (let i = 0; i < 7; i++) {
        const res = await POST(
          new NextRequest('http://localhost:3000/api/appointment', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'user-agent': 'Mozilla/5.0 SharedProxyTest',
            },
            body: JSON.stringify({
              name: 'A',
              contactNumber: '123',
              preferredLanguage: 'ta',
              consentToContact: false,
            }),
          })
        );
        expect(res.status).toBe(400);
        const json = await res.json();
        expect(json.fieldErrors?.name).toContain('உங்கள் முழுப் பெயரை');
      }
    } finally {
      vi.stubEnv('NODE_ENV', origEnv ?? 'test');
    }
  });

  it('sets Cache-Control: no-store and enforces Turnstile verification when TURNSTILE_SECRET_KEY is configured', async () => {
    process.env.TURNSTILE_SECRET_KEY = 'secret-turnstile-test-key';
    const validPayload = {
      name: 'Raghavan Nair',
      contactNumber: '9876543210',
      preferredDate: getTodayIsoDate(),
      preferredTimePeriod: 'morning',
      consentToContact: true,
      website: '',
    };

    const missingTokenRes = await POST(createRequest(validPayload, '198.51.100.77'));
    expect(missingTokenRes.status).toBe(400);
    expect(missingTokenRes.headers.get('cache-control')).toBe('no-store');
    const missingJson = await missingTokenRes.json();
    expect(missingJson.status).toBe('BOT_VERIFICATION_FAILED');

    const verifySpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }));

    const validTokenRes = await POST(
      createRequest({ ...validPayload, turnstileToken: 'valid-token-12345' }, '198.51.100.78')
    );
    expect(validTokenRes.status).toBe(503);
    expect(validTokenRes.headers.get('cache-control')).toBe('no-store');
    expect(verifySpy).toHaveBeenCalledTimes(1);
  });
});
