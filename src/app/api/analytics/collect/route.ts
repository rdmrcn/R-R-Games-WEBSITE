import { NextRequest, NextResponse } from "next/server";
import {
  getSupabaseAdminClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import {
  classifyTrafficSource,
  extractGeoFromHeaders,
  hashVisitorToken,
  parseUserAgent,
  resolvePageName,
} from "@/lib/analytics/parse";
import {
  checkRateLimit,
  extractClientIp,
  hashClientIp,
} from "@/lib/waitlist/validation";

const ALLOWED_EVENTS = new Set([
  "backrooms_card_click",
  "backrooms_page_open",
  "social_tiktok_click",
  "social_instagram_click",
  "social_youtube_click",
  "social_x_click",
  "steam_wishlist_click",
  "email_signup_start",
  "email_signup_complete",
  "contact_click",
  "nav_click",
]);

interface CollectBody {
  type?: "pageview" | "event" | "engagement";
  path?: string;
  sessionId?: string;
  visitorToken?: string;
  isReturning?: boolean;
  referrer?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  eventName?: string;
  metadata?: Record<string, unknown>;
  engagementSeconds?: number;
}

export async function POST(request: NextRequest) {
  try {
    const ipHash = hashClientIp(extractClientIp(request.headers));
    const rateCheck = checkRateLimit(`analytics:${ipHash}`, 120);
    if (!rateCheck.allowed) {
      return NextResponse.json({ ok: false }, { status: 429 });
    }

    let body: CollectBody;
    try {
      body = (await request.json()) as CollectBody;
    } catch {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const type = body.type;
    const rawPath = typeof body.path === "string" ? body.path.slice(0, 240) : "/";
    const sessionId =
      typeof body.sessionId === "string" && body.sessionId.length >= 6
        ? body.sessionId.slice(0, 64)
        : null;
    const rawVisitor =
      typeof body.visitorToken === "string" && body.visitorToken.length >= 6
        ? body.visitorToken.slice(0, 64)
        : null;

    if (!type || !sessionId || !rawVisitor) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    // Never track internal developer dashboard routes as public visitor traffic
    if (rawPath.startsWith("/developer") || rawPath.startsWith("/api")) {
      return NextResponse.json({ ok: true, stored: false });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({ ok: true, stored: false });
    }

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json({ ok: true, stored: false });
    }

    const visitorHash = hashVisitorToken(rawVisitor);
    const nowIso = new Date().toISOString();

    if (type === "pageview") {
      const siteHost = request.headers.get("host");
      const { source, referrerDomain } = classifyTrafficSource({
        referrerUrl: body.referrer,
        utmSource: body.utmSource,
        siteHost,
      });
      const { deviceType, browser, os } = parseUserAgent(
        request.headers.get("user-agent")
      );
      const { country, region } = extractGeoFromHeaders(request.headers);

      // Upsert or increment existing session
      const { data: existingSession } = await supabase
        .from("analytics_sessions")
        .select("session_id, page_count, first_seen_at")
        .eq("session_id", sessionId)
        .maybeSingle();

      if (!existingSession) {
        await supabase.from("analytics_sessions").insert({
          session_id: sessionId,
          visitor_hash: visitorHash,
          is_returning: Boolean(body.isReturning),
          first_seen_at: nowIso,
          last_seen_at: nowIso,
          duration_seconds: 0,
          page_count: 1,
          landing_path: rawPath,
          source,
          medium: body.utmMedium?.slice(0, 100) || null,
          campaign: body.utmCampaign?.slice(0, 120) || null,
          referrer_domain: referrerDomain,
          referrer_url: body.referrer?.slice(0, 400) || null,
          country,
          region,
          device_type: deviceType,
          browser,
          os,
        });
      } else {
        const firstSeenMs = new Date(existingSession.first_seen_at).getTime();
        const elapsed = Math.max(
          0,
          Math.min(7200, Math.round((Date.now() - firstSeenMs) / 1000))
        );
        await supabase
          .from("analytics_sessions")
          .update({
            last_seen_at: nowIso,
            page_count: (existingSession.page_count || 1) + 1,
            duration_seconds: elapsed,
          })
          .eq("session_id", sessionId);
      }

      await supabase.from("analytics_pageviews").insert({
        session_id: sessionId,
        visitor_hash: visitorHash,
        path: rawPath,
        page_name: resolvePageName(rawPath),
        created_at: nowIso,
        engagement_seconds: 0,
        source,
        referrer_domain: referrerDomain,
        utm_source: body.utmSource?.slice(0, 100) || null,
        utm_medium: body.utmMedium?.slice(0, 100) || null,
        utm_campaign: body.utmCampaign?.slice(0, 120) || null,
      });

      return NextResponse.json({ ok: true, stored: true });
    }

    if (type === "engagement") {
      const seconds = Math.max(
        1,
        Math.min(1800, Math.round(Number(body.engagementSeconds) || 0))
      );

      const { data: latestView } = await supabase
        .from("analytics_pageviews")
        .select("id, engagement_seconds")
        .eq("session_id", sessionId)
        .eq("path", rawPath)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (latestView) {
        await supabase
          .from("analytics_pageviews")
          .update({
            engagement_seconds: Math.min(
              3600,
              (latestView.engagement_seconds || 0) + seconds
            ),
          })
          .eq("id", latestView.id);
      }

      const { data: existingSession } = await supabase
        .from("analytics_sessions")
        .select("duration_seconds")
        .eq("session_id", sessionId)
        .maybeSingle();

      if (existingSession) {
        await supabase
          .from("analytics_sessions")
          .update({
            last_seen_at: nowIso,
            duration_seconds: Math.min(
              7200,
              (existingSession.duration_seconds || 0) + seconds
            ),
          })
          .eq("session_id", sessionId);
      }

      return NextResponse.json({ ok: true, stored: true });
    }

    if (type === "event") {
      const eventName =
        typeof body.eventName === "string" ? body.eventName.trim() : "";
      if (!ALLOWED_EVENTS.has(eventName)) {
        return NextResponse.json({ ok: false }, { status: 400 });
      }

      await supabase.from("analytics_events").insert({
        session_id: sessionId,
        visitor_hash: visitorHash,
        event_name: eventName,
        path: rawPath,
        metadata: body.metadata && typeof body.metadata === "object" ? body.metadata : {},
        created_at: nowIso,
      });

      return NextResponse.json({ ok: true, stored: true });
    }

    return NextResponse.json({ ok: false }, { status: 400 });
  } catch (error) {
    console.error("[analytics/collect] error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
