export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  resetAt: number;
};

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const buckets = new Map<string, { count: number; resetAt: number }>();

/**
 * Simple in-memory fixed-window rate limiter (5 requests per IP per 10 minutes).
 * NOTE: For multi-instance production deployments on Vercel, swap to a shared store
 * (e.g., Upstash Redis / Vercel KV).
 */
export function checkRateLimit(
  key: string,
  now: number = Date.now(),
  limit: number = MAX_REQUESTS,
  windowMs: number = WINDOW_MS
): RateLimitResult {
  // Prune expired buckets opportunistically
  if (buckets.size > 1000) {
    for (const [k, v] of buckets.entries()) {
      if (v.resetAt <= now) {
        buckets.delete(k);
      }
    }
  }

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    buckets.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, resetAt };
  }

  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  };
}

export function resetRateLimits(): void {
  buckets.clear();
}
