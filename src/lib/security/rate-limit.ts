import { createHash, randomBytes } from 'node:crypto';

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateLimitBucket>();

// Unguessable per-process CSPRNG fallback salt when RATE_LIMIT_SALT is unset.
// Avoids static literals in source code while still requiring RATE_LIMIT_SALT when
// sharing Redis buckets across serverless instances.
const EPHEMERAL_BOOT_SALT = randomBytes(24).toString('hex');

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
}

function resolveSalt(): string {
  const configured = process.env.RATE_LIMIT_SALT?.trim();
  if (configured && configured.length >= 8) {
    return configured;
  }
  return EPHEMERAL_BOOT_SALT;
}

export function hashClientIdentifier(rawIdentifier: string): string {
  const salt = resolveSalt();
  return createHash('sha256')
    .update(`${salt}:${rawIdentifier}`)
    .digest('hex')
    .slice(0, 20);
}

/**
 * In-memory sliding-window rate limiter with bounded bucket cache.
 * Limits abuse while avoiding logging raw IPs or phone numbers.
 */
export function checkRateLimit(
  rawIdentifier: string,
  limit = 5,
  windowMs = 10 * 60 * 1000
): RateLimitResult {
  const now = Date.now();
  const key = hashClientIdentifier(rawIdentifier || 'anonymous');

  if (buckets.size > 500) {
    for (const [bucketKey, entry] of buckets.entries()) {
      if (entry.resetAt <= now) {
        buckets.delete(bucketKey);
      }
    }
  }

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: limit - 1,
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    retryAfterSeconds: Math.ceil((existing.resetAt - now) / 1000),
  };
}

/**
 * Distributed Upstash Redis REST rate limiter when UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN are configured; falls back gracefully to in-memory
 * checkRateLimit otherwise.
 */
export async function checkDistributedRateLimit(
  rawIdentifier: string,
  limit = 5,
  windowMs = 10 * 60 * 1000
): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) {
    return checkRateLimit(rawIdentifier, limit, windowMs);
  }

  const key = `rl:${hashClientIdentifier(rawIdentifier || 'anonymous')}`;
  const windowSec = Math.max(1, Math.ceil(windowMs / 1000));

  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', key],
        ['EXPIRE', key, windowSec, 'NX'],
        ['TTL', key],
      ]),
      signal: AbortSignal.timeout(2500),
    });

    if (!res.ok) {
      return checkRateLimit(rawIdentifier, limit, windowMs);
    }

    const payload = (await res.json()) as Array<{ result?: number }>;
    const count = Number(payload?.[0]?.result ?? 1);
    const ttl = Math.max(1, Number(payload?.[2]?.result ?? windowSec));

    if (count > limit) {
      return { allowed: false, remaining: 0, retryAfterSeconds: ttl };
    }

    return {
      allowed: true,
      remaining: Math.max(0, limit - count),
      retryAfterSeconds: ttl,
    };
  } catch {
    return checkRateLimit(rawIdentifier, limit, windowMs);
  }
}

export function resetRateLimitStore(): void {
  buckets.clear();
}
