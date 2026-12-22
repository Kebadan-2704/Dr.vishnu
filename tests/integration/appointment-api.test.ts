import { beforeEach, describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/appointment/route';
import { resetRateLimitStore } from '@/lib/security/rate-limit';
import { getTodayIsoDate } from '@/lib/validation/appointment';

function createRequest(body: unknown, ip = '203.0.113.10') {
  return new NextRequest('http://localhost:3000/api/appointment', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

describe('POST /api/appointment', () => {
  beforeEach(() => {
    resetRateLimitStore();
    delete process.env.APPOINTMENT_DELIVERY_PROVIDER;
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

  it('enforces rate limiting after 5 requests per IP window', async () => {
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

    const blocked = await POST(createRequest(validBody, '198.51.100.42'));
    expect(blocked.status).toBe(429);
    const blockedJson = await blocked.json();
    expect(blockedJson.status).toBe('RATE_LIMITED');
  });
});
