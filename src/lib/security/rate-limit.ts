import { createHash } from 'node:crypto';

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateLimitBucket>();

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
}

export function hashClientIdentifier(rawIdentifier: string): string {
  const salt = process.env.RATE_LIMIT_SALT || 'billie-dental-default-salt';
  return createHash('sha256')
    .update(`${salt}:${rawIdentifier}`)
    .digest('hex')
    .slice(0, 16);
}

/**
 * Simple sliding-window in-memory rate limiter for single-instance or
 * warm serverless instances. Limits abuse while avoiding logging raw IPs.
 */
export function checkRateLimit(
  rawIdentifier: string,
  limit = 5,
  windowMs = 10 * 60 * 1000
): RateLimitResult {
  const now = Date.now();
  const key = hashClientIdentifier(rawIdentifier || 'anonymous');

  // Opportunistic cleanup so memory stays bounded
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

export function resetRateLimitStore(): void {
  buckets.clear();
}
