import crypto from "crypto";

export function hashVisitorToken(rawToken: string): string {
  const salt =
    process.env.ANALYTICS_SECURITY_SALT ||
    process.env.WAITLIST_SECURITY_SALT ||
    "rr-games-analytics-default-salt";
  return crypto
    .createHash("sha256")
    .update(`${salt}:${rawToken}`)
    .digest("hex")
    .slice(0, 32);
}

export function resolvePageName(path: string): string {
  const clean = path.split("?")[0].replace(/\/+$/, "") || "/";
  if (clean === "/") return "R&R Games Homepage";
  if (clean === "/studio") return "Studio & Brand Identity";
  if (clean === "/games") return "Games Portfolio";
  if (clean === "/games/backrooms-lost-in-time")
    return "Backrooms: Lost In Time";
  if (clean === "/privacy") return "Privacy Policy";
  if (clean === "/unsubscribe") return "Email Preferences / Unsubscribe";
  if (clean.startsWith("/games/")) {
    const slug = clean.replace("/games/", "");
    return slug
      .split("-")
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(" ");
  }
  return clean;
}

export function classifyTrafficSource(params: {
  referrerUrl?: string | null;
  utmSource?: string | null;
  siteHost?: string | null;
}): {
  source: string;
  referrerDomain: string | null;
} {
  const utm = params.utmSource?.trim().toLowerCase() || "";
  if (utm) {
    if (utm.includes("tiktok")) return { source: "TikTok", referrerDomain: "tiktok.com" };
    if (utm.includes("instagram"))
      return { source: "Instagram", referrerDomain: "instagram.com" };
    if (utm.includes("youtube") || utm === "yt")
      return { source: "YouTube", referrerDomain: "youtube.com" };
    if (utm === "x" || utm.includes("twitter"))
      return { source: "X / Twitter", referrerDomain: "x.com" };
    if (utm.includes("google")) return { source: "Google", referrerDomain: "google.com" };
    if (utm.includes("bing")) return { source: "Bing", referrerDomain: "bing.com" };
    if (utm.includes("reddit")) return { source: "Reddit", referrerDomain: "reddit.com" };
    if (utm.includes("steam"))
      return { source: "Steam", referrerDomain: "store.steampowered.com" };
    return {
      source: utm.charAt(0).toUpperCase() + utm.slice(1),
      referrerDomain: utm,
    };
  }

  const rawRef = params.referrerUrl?.trim() || "";
  if (!rawRef) {
    return { source: "Direct", referrerDomain: null };
  }

  try {
    const parsed = new URL(rawRef);
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();

    if (params.siteHost && host === params.siteHost.replace(/^www\./i, "").toLowerCase()) {
      return { source: "Direct", referrerDomain: null };
    }

    if (host.includes("google.")) return { source: "Google", referrerDomain: host };
    if (host.includes("bing.com")) return { source: "Bing", referrerDomain: host };
    if (host.includes("tiktok.com")) return { source: "TikTok", referrerDomain: host };
    if (host.includes("instagram.com"))
      return { source: "Instagram", referrerDomain: host };
    if (host.includes("youtube.com") || host === "youtu.be")
      return { source: "YouTube", referrerDomain: host };
    if (host === "t.co" || host.includes("twitter.com") || host === "x.com")
      return { source: "X / Twitter", referrerDomain: host };
    if (host.includes("reddit.com") || host === "redd.it")
      return { source: "Reddit", referrerDomain: host };
    if (host.includes("steampowered.com") || host.includes("steamcommunity.com"))
      return { source: "Steam", referrerDomain: host };

    return { source: host, referrerDomain: host };
  } catch {
    return { source: "Direct", referrerDomain: null };
  }
}

export function parseUserAgent(uaRaw: string | null): {
  deviceType: "desktop" | "mobile" | "tablet";
  browser: string;
  os: string;
} {
  const ua = uaRaw || "";

  let deviceType: "desktop" | "mobile" | "tablet" = "desktop";
  if (/ipad|tablet|playbook|silk/i.test(ua)) {
    deviceType = "tablet";
  } else if (/mobi|iphone|ipod|android.*mobile|windows phone/i.test(ua)) {
    deviceType = "mobile";
  }

  let browser = "Other";
  if (/edg\//i.test(ua)) browser = "Edge";
  else if (/opr\/|opera/i.test(ua)) browser = "Opera";
  else if (/chrome|crios/i.test(ua) && !/edg/i.test(ua)) browser = "Chrome";
  else if (/firefox|fxios/i.test(ua)) browser = "Firefox";
  else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) browser = "Safari";

  let os = "Other";
  if (/windows/i.test(ua)) os = "Windows";
  else if (/iphone|ipad|ipod/i.test(ua)) os = "iOS";
  else if (/mac os x|macintosh/i.test(ua)) os = "macOS";
  else if (/android/i.test(ua)) os = "Android";
  else if (/linux/i.test(ua)) os = "Linux";

  return { deviceType, browser, os };
}

export function extractGeoFromHeaders(headers: Headers): {
  country: string;
  region: string | null;
} {
  const country = headers.get("x-vercel-ip-country")?.trim() || "Unknown";
  const region = headers.get("x-vercel-ip-country-region")?.trim() || null;
  return { country, region };
}
