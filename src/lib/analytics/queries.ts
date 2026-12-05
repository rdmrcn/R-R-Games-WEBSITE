import {
  getSupabaseAdminClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export type DateRangePreset = "today" | "7d" | "30d" | "90d" | "all" | "custom";

export interface AnalyticsDashboardResponse {
  databaseConfigured: boolean;
  tablesReady: boolean;
  setupMessage: string | null;
  range: {
    preset: DateRangePreset;
    from: string;
    to: string;
    previousFrom: string | null;
    previousTo: string | null;
  };
  overview: {
    totalVisitors: number;
    uniqueVisitors: number;
    pageViews: number;
    sessions: number;
    avgSessionDurationSeconds: number;
    pagesPerSession: number;
    returningVisitors: number;
    newVisitors: number;
    bounceRatePercent: number;
    deltas: {
      uniqueVisitorsPct: number | null;
      pageViewsPct: number | null;
      sessionsPct: number | null;
      avgDurationPct: number | null;
      bounceRateDelta: number | null;
    };
  };
  dailySeries: {
    date: string;
    pageViews: number;
    uniqueVisitors: number;
    sessions: number;
  }[];
  pages: {
    path: string;
    pageName: string;
    views: number;
    uniqueVisitors: number;
    avgEngagementSeconds: number;
    sharePercent: number;
  }[];
  trafficSources: {
    source: string;
    medium: string | null;
    campaign: string | null;
    referrerDomain: string | null;
    visitors: number;
    sessions: number;
    topLandingPage: string;
  }[];
  devices: {
    countries: { country: string; region: string | null; sessions: number; sharePercent: number }[];
    deviceTypes: { type: "desktop" | "mobile" | "tablet"; sessions: number; sharePercent: number }[];
    browsers: { name: string; sessions: number; sharePercent: number }[];
    operatingSystems: { name: string; sessions: number; sharePercent: number }[];
  };
  realtime: {
    activeVisitors: number;
    recentPageViews: {
      path: string;
      pageName: string;
      source: string;
      createdAt: string;
    }[];
    activeLandingPages: { path: string; sessions: number }[];
  };
  gamePerformance: {
    backroomsPageViews: number;
    backroomsUniqueVisitors: number;
    shareOfSiteTrafficPercent: number;
    events: {
      eventName: string;
      totalOccurrences: number;
      uniqueUsers: number;
      lastOccurredAt: string | null;
      associatedPage: string;
    }[];
    recentEvents: {
      eventName: string;
      path: string;
      createdAt: string;
    }[];
  };
  emailRegistrations: {
    totalRegistered: number;
    newToday: number;
    last7Days: number;
    last30Days: number;
    confirmed: number;
    unconfirmed: number;
    unsubscribed: number;
    conversionRatePercent: number | null;
  };
}

interface SessionRow {
  session_id: string;
  visitor_hash: string;
  is_returning: boolean;
  first_seen_at: string;
  last_seen_at: string;
  duration_seconds: number;
  page_count: number;
  landing_path: string;
  source: string;
  medium: string | null;
  campaign: string | null;
  referrer_domain: string | null;
  country: string;
  region: string | null;
  device_type: "desktop" | "mobile" | "tablet";
  browser: string;
  os: string;
}

interface PageviewRow {
  session_id: string;
  visitor_hash: string;
  path: string;
  page_name: string;
  created_at: string;
  engagement_seconds: number;
  source: string;
}

interface EventRow {
  visitor_hash: string;
  event_name: string;
  path: string;
  created_at: string;
}

interface SubscriberRow {
  registered_at: string;
  confirmation_status: string;
}

function resolveDateBounds(
  preset: DateRangePreset,
  customFrom?: string | null,
  customTo?: string | null
) {
  const now = new Date();
  let to = new Date(now);
  let from = new Date(now);

  if (preset === "today") {
    from.setUTCHours(0, 0, 0, 0);
  } else if (preset === "7d") {
    from = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  } else if (preset === "30d") {
    from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  } else if (preset === "90d") {
    from = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
  } else if (preset === "all") {
    from = new Date("2025-01-01T00:00:00.000Z");
  } else if (preset === "custom" && customFrom && customTo) {
    const parsedFrom = new Date(`${customFrom}T00:00:00.000Z`);
    const parsedTo = new Date(`${customTo}T23:59:59.999Z`);
    if (!Number.isNaN(parsedFrom.getTime()) && !Number.isNaN(parsedTo.getTime()) && parsedFrom <= parsedTo) {
      from = parsedFrom;
      to = parsedTo;
    } else {
      from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    }
  } else {
    from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  }

  let previousFrom: Date | null = null;
  let previousTo: Date | null = null;
  if (preset !== "all") {
    const spanMs = Math.max(60 * 60 * 1000, to.getTime() - from.getTime());
    previousTo = new Date(from.getTime() - 1);
    previousFrom = new Date(previousTo.getTime() - spanMs);
  }

  return { from, to, previousFrom, previousTo };
}

function pctDelta(current: number, previous: number | null): number | null {
  if (previous === null) return null;
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

function buildEmptyResponse(
  preset: DateRangePreset,
  bounds: ReturnType<typeof resolveDateBounds>,
  databaseConfigured: boolean,
  tablesReady: boolean,
  setupMessage: string | null
): AnalyticsDashboardResponse {
  return {
    databaseConfigured,
    tablesReady,
    setupMessage,
    range: {
      preset,
      from: bounds.from.toISOString(),
      to: bounds.to.toISOString(),
      previousFrom: bounds.previousFrom?.toISOString() || null,
      previousTo: bounds.previousTo?.toISOString() || null,
    },
    overview: {
      totalVisitors: 0,
      uniqueVisitors: 0,
      pageViews: 0,
      sessions: 0,
      avgSessionDurationSeconds: 0,
      pagesPerSession: 0,
      returningVisitors: 0,
      newVisitors: 0,
      bounceRatePercent: 0,
      deltas: {
        uniqueVisitorsPct: null,
        pageViewsPct: null,
        sessionsPct: null,
        avgDurationPct: null,
        bounceRateDelta: null,
      },
    },
    dailySeries: [],
    pages: [],
    trafficSources: [],
    devices: {
      countries: [],
      deviceTypes: [],
      browsers: [],
      operatingSystems: [],
    },
    realtime: {
      activeVisitors: 0,
      recentPageViews: [],
      activeLandingPages: [],
    },
    gamePerformance: {
      backroomsPageViews: 0,
      backroomsUniqueVisitors: 0,
      shareOfSiteTrafficPercent: 0,
      events: [],
      recentEvents: [],
    },
    emailRegistrations: {
      totalRegistered: 0,
      newToday: 0,
      last7Days: 0,
      last30Days: 0,
      confirmed: 0,
      unconfirmed: 0,
      unsubscribed: 0,
      conversionRatePercent: null,
    },
  };
}

export async function queryDeveloperAnalytics(params: {
  preset: DateRangePreset;
  customFrom?: string | null;
  customTo?: string | null;
}): Promise<AnalyticsDashboardResponse> {
  const bounds = resolveDateBounds(
    params.preset,
    params.customFrom,
    params.customTo
  );

  if (!isSupabaseConfigured()) {
    return buildEmptyResponse(
      params.preset,
      bounds,
      false,
      false,
      "Supabase is not configured in this environment yet. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then run migrations 001 and 002 to start recording real analytics."
    );
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return buildEmptyResponse(
      params.preset,
      bounds,
      false,
      false,
      "Supabase client could not be initialized."
    );
  }

  const fromIso = bounds.from.toISOString();
  const toIso = bounds.to.toISOString();

  const [
    sessionsRes,
    pageviewsRes,
    eventsRes,
    subscribersRes,
    prevSessionsRes,
    prevPageviewsRes,
    realtimeSessionsRes,
    realtimePageviewsRes,
  ] = await Promise.all([
    supabase
      .from("analytics_sessions")
      .select(
        "session_id, visitor_hash, is_returning, first_seen_at, last_seen_at, duration_seconds, page_count, landing_path, source, medium, campaign, referrer_domain, country, region, device_type, browser, os"
      )
      .gte("first_seen_at", fromIso)
      .lte("first_seen_at", toIso)
      .limit(10000),
    supabase
      .from("analytics_pageviews")
      .select(
        "session_id, visitor_hash, path, page_name, created_at, engagement_seconds, source"
      )
      .gte("created_at", fromIso)
      .lte("created_at", toIso)
      .limit(25000),
    supabase
      .from("analytics_events")
      .select("visitor_hash, event_name, path, created_at")
      .gte("created_at", fromIso)
      .lte("created_at", toIso)
      .order("created_at", { ascending: false })
      .limit(10000),
    supabase
      .from("waitlist_subscribers")
      .select("registered_at, confirmation_status")
      .limit(20000),
    bounds.previousFrom && bounds.previousTo
      ? supabase
          .from("analytics_sessions")
          .select("visitor_hash, duration_seconds, page_count")
          .gte("first_seen_at", bounds.previousFrom.toISOString())
          .lte("first_seen_at", bounds.previousTo.toISOString())
          .limit(10000)
      : Promise.resolve({ data: null, error: null }),
    bounds.previousFrom && bounds.previousTo
      ? supabase
          .from("analytics_pageviews")
          .select("id")
          .gte("created_at", bounds.previousFrom.toISOString())
          .lte("created_at", bounds.previousTo.toISOString())
          .limit(25000)
      : Promise.resolve({ data: null, error: null }),
    supabase
      .from("analytics_sessions")
      .select("session_id, visitor_hash, landing_path")
      .gte("last_seen_at", new Date(Date.now() - 5 * 60 * 1000).toISOString())
      .limit(500),
    supabase
      .from("analytics_pageviews")
      .select("path, page_name, source, created_at")
      .order("created_at", { ascending: false })
      .limit(15),
  ]);

  if (sessionsRes.error || pageviewsRes.error || eventsRes.error) {
    return buildEmptyResponse(
      params.preset,
      bounds,
      true,
      false,
      "Supabase is connected, but analytics tables are missing. Run supabase/migrations/002_create_analytics_tables.sql in the Supabase SQL Editor."
    );
  }

  const sessions = (sessionsRes.data || []) as SessionRow[];
  const pageviews = (pageviewsRes.data || []) as PageviewRow[];
  const events = (eventsRes.data || []) as EventRow[];
  const subscribers = ((subscribersRes.data || []) as SubscriberRow[]);

  // Overview aggregates
  const uniqueVisitorSet = new Set(sessions.map((s) => s.visitor_hash));
  const returningSet = new Set(
    sessions.filter((s) => s.is_returning).map((s) => s.visitor_hash)
  );
  const totalSessions = sessions.length;
  const totalPageViews = pageviews.length;
  const totalDuration = sessions.reduce(
    (sum, s) => sum + (s.duration_seconds || 0),
    0
  );
  const avgDuration =
    totalSessions > 0 ? Math.round(totalDuration / totalSessions) : 0;
  const pagesPerSession =
    totalSessions > 0
      ? Math.round((totalPageViews / totalSessions) * 100) / 100
      : 0;
  const bouncedSessions = sessions.filter((s) => (s.page_count || 1) <= 1).length;
  const bounceRatePercent =
    totalSessions > 0
      ? Math.round((bouncedSessions / totalSessions) * 1000) / 10
      : 0;

  // Previous period deltas
  let uniqueVisitorsPct: number | null = null;
  let pageViewsPct: number | null = null;
  let sessionsPct: number | null = null;
  let avgDurationPct: number | null = null;
  let bounceRateDelta: number | null = null;

  if (prevSessionsRes.data && prevPageviewsRes.data) {
    const prevSessions = prevSessionsRes.data as {
      visitor_hash: string;
      duration_seconds: number;
      page_count: number;
    }[];
    const prevUnique = new Set(prevSessions.map((s) => s.visitor_hash)).size;
    const prevCount = prevSessions.length;
    const prevViews = prevPageviewsRes.data.length;
    const prevAvgDur =
      prevCount > 0
        ? Math.round(
            prevSessions.reduce((a, b) => a + (b.duration_seconds || 0), 0) /
              prevCount
          )
        : 0;
    const prevBounce =
      prevCount > 0
        ? Math.round(
            (prevSessions.filter((s) => (s.page_count || 1) <= 1).length /
              prevCount) *
              1000
          ) / 10
        : 0;

    uniqueVisitorsPct = pctDelta(uniqueVisitorSet.size, prevUnique);
    pageViewsPct = pctDelta(totalPageViews, prevViews);
    sessionsPct = pctDelta(totalSessions, prevCount);
    avgDurationPct = pctDelta(avgDuration, prevAvgDur);
    bounceRateDelta = Math.round((bounceRatePercent - prevBounce) * 10) / 10;
  }

  // Daily time-series
  const dailyMap = new Map<
    string,
    { views: number; visitors: Set<string>; sessions: Set<string> }
  >();
  for (const pv of pageviews) {
    const day = pv.created_at.slice(0, 10);
    let bucket = dailyMap.get(day);
    if (!bucket) {
      bucket = { views: 0, visitors: new Set(), sessions: new Set() };
      dailyMap.set(day, bucket);
    }
    bucket.views += 1;
    bucket.visitors.add(pv.visitor_hash);
    bucket.sessions.add(pv.session_id);
  }
  const dailySeries = Array.from(dailyMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, bucket]) => ({
      date,
      pageViews: bucket.views,
      uniqueVisitors: bucket.visitors.size,
      sessions: bucket.sessions.size,
    }));

  // Page-by-page breakdown
  const pageMap = new Map<
    string,
    { pageName: string; views: number; visitors: Set<string>; engSum: number }
  >();
  for (const pv of pageviews) {
    let entry = pageMap.get(pv.path);
    if (!entry) {
      entry = {
        pageName: pv.page_name,
        views: 0,
        visitors: new Set(),
        engSum: 0,
      };
      pageMap.set(pv.path, entry);
    }
    entry.views += 1;
    entry.visitors.add(pv.visitor_hash);
    entry.engSum += pv.engagement_seconds || 0;
  }
  const pages = Array.from(pageMap.entries())
    .map(([path, p]) => ({
      path,
      pageName: p.pageName,
      views: p.views,
      uniqueVisitors: p.visitors.size,
      avgEngagementSeconds: p.views > 0 ? Math.round(p.engSum / p.views) : 0,
      sharePercent:
        totalPageViews > 0
          ? Math.round((p.views / totalPageViews) * 1000) / 10
          : 0,
    }))
    .sort((a, b) => b.views - a.views);

  // Traffic sources & UTM campaigns
  const sourceMap = new Map<
    string,
    {
      source: string;
      medium: string | null;
      campaign: string | null;
      referrerDomain: string | null;
      visitors: Set<string>;
      sessions: number;
      landings: Map<string, number>;
    }
  >();
  for (const s of sessions) {
    const key = `${s.source}|${s.medium || ""}|${s.campaign || ""}|${s.referrer_domain || ""}`;
    let entry = sourceMap.get(key);
    if (!entry) {
      entry = {
        source: s.source,
        medium: s.medium,
        campaign: s.campaign,
        referrerDomain: s.referrer_domain,
        visitors: new Set(),
        sessions: 0,
        landings: new Map(),
      };
      sourceMap.set(key, entry);
    }
    entry.visitors.add(s.visitor_hash);
    entry.sessions += 1;
    entry.landings.set(
      s.landing_path,
      (entry.landings.get(s.landing_path) || 0) + 1
    );
  }
  const trafficSources = Array.from(sourceMap.values())
    .map((entry) => {
      let topLanding = "/";
      let topCount = 0;
      for (const [lp, cnt] of entry.landings.entries()) {
        if (cnt > topCount) {
          topLanding = lp;
          topCount = cnt;
        }
      }
      return {
        source: entry.source,
        medium: entry.medium,
        campaign: entry.campaign,
        referrerDomain: entry.referrerDomain,
        visitors: entry.visitors.size,
        sessions: entry.sessions,
        topLandingPage: topLanding,
      };
    })
    .sort((a, b) => b.sessions - a.sessions);

  // Devices, countries, browsers, OS
  const countMap = <T extends string>(items: T[]) => {
    const m = new Map<T, number>();
    for (const item of items) m.set(item, (m.get(item) || 0) + 1);
    return Array.from(m.entries())
      .map(([name, count]) => ({
        name,
        sessions: count,
        sharePercent:
          totalSessions > 0
            ? Math.round((count / totalSessions) * 1000) / 10
            : 0,
      }))
      .sort((a, b) => b.sessions - a.sessions);
  };

  const countryMap = new Map<
    string,
    { country: string; region: string | null; sessions: number }
  >();
  for (const s of sessions) {
    const key = `${s.country}|${s.region || ""}`;
    const existing = countryMap.get(key);
    if (existing) existing.sessions += 1;
    else countryMap.set(key, { country: s.country, region: s.region, sessions: 1 });
  }
  const countries = Array.from(countryMap.values())
    .map((c) => ({
      ...c,
      sharePercent:
        totalSessions > 0
          ? Math.round((c.sessions / totalSessions) * 1000) / 10
          : 0,
    }))
    .sort((a, b) => b.sessions - a.sessions);

  const deviceTypes = countMap(sessions.map((s) => s.device_type)).map((d) => ({
    type: d.name as "desktop" | "mobile" | "tablet",
    sessions: d.sessions,
    sharePercent: d.sharePercent,
  }));

  // Realtime
  const rtSessions = (realtimeSessionsRes.data || []) as {
    session_id: string;
    visitor_hash: string;
    landing_path: string;
  }[];
  const rtLandingMap = new Map<string, number>();
  for (const s of rtSessions) {
    rtLandingMap.set(s.landing_path, (rtLandingMap.get(s.landing_path) || 0) + 1);
  }

  // Game Page Performance & Events
  const blitViews = pageviews.filter(
    (p) => p.path === "/games/backrooms-lost-in-time"
  );
  const blitUnique = new Set(blitViews.map((p) => p.visitor_hash)).size;

  const eventAggMap = new Map<
    string,
    { count: number; users: Set<string>; lastAt: string | null; path: string }
  >();
  for (const ev of events) {
    let bucket = eventAggMap.get(ev.event_name);
    if (!bucket) {
      bucket = {
        count: 0,
        users: new Set(),
        lastAt: ev.created_at,
        path: ev.path,
      };
      eventAggMap.set(ev.event_name, bucket);
    }
    bucket.count += 1;
    bucket.users.add(ev.visitor_hash);
  }

  const eventRows = Array.from(eventAggMap.entries())
    .map(([eventName, b]) => ({
      eventName,
      totalOccurrences: b.count,
      uniqueUsers: b.users.size,
      lastOccurredAt: b.lastAt,
      associatedPage: b.path,
    }))
    .sort((a, b) => b.totalOccurrences - a.totalOccurrences);

  // Email registrations (aggregated counts only — zero emails exposed here)
  const nowMs = Date.now();
  const startOfToday = new Date();
  startOfToday.setUTCHours(0, 0, 0, 0);
  const activeSubs = subscribers.filter(
    (s) => s.confirmation_status !== "unsubscribed"
  );
  const newToday = activeSubs.filter(
    (s) => new Date(s.registered_at).getTime() >= startOfToday.getTime()
  ).length;
  const last7Days = activeSubs.filter(
    (s) => new Date(s.registered_at).getTime() >= nowMs - 7 * 86400000
  ).length;
  const last30Days = activeSubs.filter(
    (s) => new Date(s.registered_at).getTime() >= nowMs - 30 * 86400000
  ).length;
  const confirmed = activeSubs.filter(
    (s) => s.confirmation_status === "confirmed"
  ).length;
  const unconfirmed = activeSubs.filter(
    (s) => s.confirmation_status === "pending"
  ).length;
  const unsubscribed = subscribers.filter(
    (s) => s.confirmation_status === "unsubscribed"
  ).length;

  const subsInRange = activeSubs.filter((s) => {
    const t = new Date(s.registered_at).getTime();
    return t >= bounds.from.getTime() && t <= bounds.to.getTime();
  }).length;

  const conversionRatePercent =
    blitUnique > 0
      ? Math.round((subsInRange / blitUnique) * 1000) / 10
      : null;

  return {
    databaseConfigured: true,
    tablesReady: true,
    setupMessage: null,
    range: {
      preset: params.preset,
      from: fromIso,
      to: toIso,
      previousFrom: bounds.previousFrom?.toISOString() || null,
      previousTo: bounds.previousTo?.toISOString() || null,
    },
    overview: {
      totalVisitors: totalSessions,
      uniqueVisitors: uniqueVisitorSet.size,
      pageViews: totalPageViews,
      sessions: totalSessions,
      avgSessionDurationSeconds: avgDuration,
      pagesPerSession,
      returningVisitors: returningSet.size,
      newVisitors: Math.max(0, uniqueVisitorSet.size - returningSet.size),
      bounceRatePercent,
      deltas: {
        uniqueVisitorsPct,
        pageViewsPct,
        sessionsPct,
        avgDurationPct,
        bounceRateDelta,
      },
    },
    dailySeries,
    pages,
    trafficSources,
    devices: {
      countries,
      deviceTypes,
      browsers: countMap(sessions.map((s) => s.browser)),
      operatingSystems: countMap(sessions.map((s) => s.os)),
    },
    realtime: {
      activeVisitors: new Set(rtSessions.map((s) => s.visitor_hash)).size,
      recentPageViews: ((realtimePageviewsRes.data || []) as {
        path: string;
        page_name: string;
        source: string;
        created_at: string;
      }[]).map((r) => ({
        path: r.path,
        pageName: r.page_name,
        source: r.source,
        createdAt: r.created_at,
      })),
      activeLandingPages: Array.from(rtLandingMap.entries())
        .map(([path, cnt]) => ({ path, sessions: cnt }))
        .sort((a, b) => b.sessions - a.sessions),
    },
    gamePerformance: {
      backroomsPageViews: blitViews.length,
      backroomsUniqueVisitors: blitUnique,
      shareOfSiteTrafficPercent:
        totalPageViews > 0
          ? Math.round((blitViews.length / totalPageViews) * 1000) / 10
          : 0,
      events: eventRows,
      recentEvents: events.slice(0, 20).map((e) => ({
        eventName: e.event_name,
        path: e.path,
        createdAt: e.created_at,
      })),
    },
    emailRegistrations: {
      totalRegistered: activeSubs.length,
      newToday,
      last7Days,
      last30Days,
      confirmed,
      unconfirmed,
      unsubscribed,
      conversionRatePercent,
    },
  };
}
