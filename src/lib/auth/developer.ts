import crypto from "crypto";
import { cookies } from "next/headers";

export const DEV_SESSION_COOKIE = "rr_dev_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export function isDeveloperAuthConfigured(): boolean {
  const password = process.env.DEVELOPER_ADMIN_PASSWORD?.trim();
  const secret = process.env.DEVELOPER_SESSION_SECRET?.trim();
  return Boolean(password && password.length >= 8 && secret && secret.length >= 16);
}

function getSigningSecret(): string {
  return process.env.DEVELOPER_SESSION_SECRET?.trim() || "";
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  if (!isDeveloperAuthConfigured()) return false;

  const expectedPassword = process.env.DEVELOPER_ADMIN_PASSWORD!.trim();
  const expectedEmail = process.env.DEVELOPER_ADMIN_EMAIL?.trim().toLowerCase();

  if (expectedEmail) {
    const providedEmail = email.trim().toLowerCase();
    if (!safeEqual(providedEmail, expectedEmail)) {
      return false;
    }
  }

  return safeEqual(password, expectedPassword);
}

export function createSessionToken(adminLabel: string): string {
  const secret = getSigningSecret();
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(
    JSON.stringify({ sub: adminLabel, role: "admin", exp: expiresAt })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): {
  valid: boolean;
  adminLabel?: string;
} {
  if (!token || !isDeveloperAuthConfigured()) {
    return { valid: false };
  }

  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };

  const [payload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");

  if (!safeEqual(providedSig, expectedSig)) {
    return { valid: false };
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { sub?: string; role?: string; exp?: number };

    if (
      decoded.role !== "admin" ||
      typeof decoded.exp !== "number" ||
      decoded.exp < Math.floor(Date.now() / 1000)
    ) {
      return { valid: false };
    }

    return { valid: true, adminLabel: decoded.sub || "R&R Admin" };
  } catch {
    return { valid: false };
  }
}

export async function getDeveloperSession(): Promise<{
  authenticated: boolean;
  adminLabel?: string;
}> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(DEV_SESSION_COOKIE)?.value;
  const result = verifySessionToken(raw);
  return {
    authenticated: result.valid,
    adminLabel: result.adminLabel,
  };
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
