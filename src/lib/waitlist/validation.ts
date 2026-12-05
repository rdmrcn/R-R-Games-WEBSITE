import crypto from "crypto";

const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const MAX_EMAIL_LENGTH = 254;

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isValidEmail(raw: string): boolean {
  const normalized = normalizeEmail(raw);
  if (!normalized || normalized.length > MAX_EMAIL_LENGTH) {
    return false;
  }
  return EMAIL_REGEX.test(normalized);
}

export function hashClientIp(ip: string): string {
  const salt = process.env.WAITLIST_SECURITY_SALT || "rr-games-waitlist-default-salt";
  return crypto
    .createHash("sha256")
    .update(`${salt}:${ip}`)
    .digest("hex")
    .slice(0, 32);
}

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return headers.get("x-real-ip")?.trim() || "unknown";
}

// In-memory sliding window rate limiter (per server instance)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_ATTEMPTS = 8;

const requestLog = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  maxAttempts = RATE_LIMIT_MAX_ATTEMPTS
): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (requestLog.get(key) || []).filter((ts) => ts > windowStart);

  if (timestamps.length >= maxAttempts) {
    const oldest = timestamps[0] || now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    requestLog.set(key, timestamps);
    return { allowed: false, retryAfterSeconds };
  }

  timestamps.push(now);
  requestLog.set(key, timestamps);

  // Prevent unbounded memory growth
  if (requestLog.size > 5000) {
    for (const [entryKey, times] of requestLog.entries()) {
      if (times.every((ts) => ts <= windowStart)) {
        requestLog.delete(entryKey);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
