"use client";

export type AnalyticsEventName =
  | "backrooms_card_click"
  | "backrooms_page_open"
  | "social_tiktok_click"
  | "social_instagram_click"
  | "social_youtube_click"
  | "social_x_click"
  | "steam_wishlist_click"
  | "email_signup_start"
  | "email_signup_complete"
  | "contact_click"
  | "nav_click";

export const CONSENT_STORAGE_KEY = "rr_analytics_consent_v1";
const SESSION_STORAGE_KEY = "rr_analytics_session_id_v1";
const VISITOR_STORAGE_KEY = "rr_analytics_visitor_id_v1";

export type ConsentState = "granted" | "denied" | "unset";

export function getAnalyticsConsent(): ConsentState {
  if (typeof window === "undefined") return "unset";
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
    return "unset";
  } catch {
    return "unset";
  }
}

export function setAnalyticsConsent(state: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, state);
    window.dispatchEvent(
      new CustomEvent("rr-analytics-consent-changed", { detail: state })
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    let sid = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!sid) {
      sid = generateId();
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, sid);
    }
    return sid;
  } catch {
    return generateId();
  }
}

export function getOrCreateVisitorToken(): { token: string; isReturning: boolean } {
  if (typeof window === "undefined") return { token: "ssr", isReturning: false };
  try {
    const existing = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    if (existing) {
      return { token: existing, isReturning: true };
    }
    const created = generateId();
    window.localStorage.setItem(VISITOR_STORAGE_KEY, created);
    return { token: created, isReturning: false };
  } catch {
    return { token: generateId(), isReturning: false };
  }
}

export function extractUtmParams(search: string): {
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
} {
  const params = new URLSearchParams(search);
  return {
    utmSource: params.get("utm_source")?.trim().slice(0, 100) || null,
    utmMedium: params.get("utm_medium")?.trim().slice(0, 100) || null,
    utmCampaign: params.get("utm_campaign")?.trim().slice(0, 120) || null,
  };
}

export function sendAnalyticsPayload(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "granted") return;

  const body = JSON.stringify(payload);
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/collect", blob);
      return;
    }
    void fetch("/api/analytics/collect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    // Non-blocking telemetry
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  metadata?: Record<string, string | number | boolean | null>
): void {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "granted") return;

  const { token } = getOrCreateVisitorToken();
  sendAnalyticsPayload({
    type: "event",
    eventName,
    path: window.location.pathname,
    sessionId: getOrCreateSessionId(),
    visitorToken: token,
    metadata: metadata || {},
  });
}
