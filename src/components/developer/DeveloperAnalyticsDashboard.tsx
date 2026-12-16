"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertCircle,
  BarChart3,
  Check,
  Clock,
  Copy,
  Download,
  FileText,
  Gamepad2,
  Globe,
  LayoutDashboard,
  Link2,
  LogOut,
  Mail,
  Monitor,
  RefreshCw,
  Shield,
  Users,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";
import type {
  AnalyticsDashboardResponse,
  DateRangePreset,
} from "@/lib/analytics/queries";

interface DeveloperAnalyticsDashboardProps {
  adminLabel: string;
  initialData: AnalyticsDashboardResponse;
}

type NavSection =
  | "overview"
  | "website"
  | "pages"
  | "sources"
  | "devices"
  | "realtime"
  | "games"
  | "registrations";

interface ProtectedSubscriber {
  id: string;
  email: string;
  game_slug: string;
  source_form?: string;
  registered_at: string;
  consent_given: boolean;
  confirmation_status: string;
}

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "website", label: "Website Analytics", icon: BarChart3 },
  { id: "pages", label: "Page Performance", icon: FileText },
  { id: "sources", label: "Traffic Sources", icon: Globe },
  { id: "devices", label: "Visitor Devices", icon: Monitor },
  { id: "realtime", label: "Real-Time Activity", icon: Activity },
  { id: "games", label: "Game Page Performance", icon: Gamepad2 },
  { id: "registrations", label: "Email Registrations", icon: Mail },
];

const RANGE_OPTIONS: { id: DateRangePreset; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "7d", label: "Last 7 Days" },
  { id: "30d", label: "Last 30 Days" },
  { id: "90d", label: "Last 90 Days" },
  { id: "all", label: "All Time" },
  { id: "custom", label: "Custom" },
];

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return "0s";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

function DeltaBadge({
  value,
  invertGood = false,
  suffix = "%",
}: {
  value: number | null;
  invertGood?: boolean;
  suffix?: string;
}) {
  if (value === null) {
    return (
      <span className="font-mono text-[10px] text-corp-muted">
        vs prev: n/a
      </span>
    );
  }
  const positive = value >= 0;
  const isGood = invertGood ? !positive : positive;
  return (
    <span
      className={`font-mono text-[10px] ${
        value === 0
          ? "text-corp-muted"
          : isGood
            ? "text-emerald-400"
            : "text-amber-300"
      }`}
    >
      {positive ? "+" : ""}
      {value}
      {suffix} vs prev
    </span>
  );
}

function TrafficChart({
  series,
}: {
  series: AnalyticsDashboardResponse["dailySeries"];
}) {
  if (series.length === 0) {
    return (
      <div className="flex h-52 items-center justify-center border border-corp-border bg-corp-bg/60 font-mono text-xs text-corp-muted">
        No recorded traffic data in this date range yet.
      </div>
    );
  }

  const maxViews = Math.max(1, ...series.map((d) => d.pageViews));
  const width = 760;
  const height = 190;
  const padX = 24;
  const padY = 18;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const points = series.map((item, idx) => {
    const x =
      series.length === 1
        ? padX + plotW / 2
        : padX + (idx / (series.length - 1)) * plotW;
    const y = padY + plotH - (item.pageViews / maxViews) * plotH;
    return { x, y, ...item };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = `M ${points[0].x} ${height - padY} ${points
    .map((p) => `L ${p.x} ${p.y}`)
    .join(" ")} L ${points[points.length - 1].x} ${height - padY} Z`;

  return (
    <div className="border border-corp-border bg-corp-bg p-4">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-52 w-full"
        role="img"
        aria-label="Daily page views trend chart"
      >
        <defs>
          <linearGradient id="dev-area-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#647ea6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#202b3b" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map((t) => {
          const y = padY + plotH * t;
          return (
            <line
              key={t}
              x1={padX}
              y1={y}
              x2={width - padX}
              y2={y}
              stroke="#303642"
              strokeWidth="1"
            />
          );
        })}

        <path d={areaPath} fill="url(#dev-area-fill)" />
        <polyline
          fill="none"
          stroke="#c8cfd9"
          strokeWidth="2"
          points={polyline}
        />

        {points.map((p) => (
          <circle key={p.date} cx={p.x} cy={p.y} r="3" fill="#f0f1f3">
            <title>
              {p.date}: {p.pageViews} views ({p.uniqueVisitors} unique)
            </title>
          </circle>
        ))}
      </svg>

      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-corp-muted">
        <span>{series[0]?.date}</span>
        <span>Peak: {maxViews} views/day</span>
        <span>{series[series.length - 1]?.date}</span>
      </div>
    </div>
  );
}

export function DeveloperAnalyticsDashboard({
  adminLabel,
  initialData,
}: DeveloperAnalyticsDashboardProps) {
  const router = useRouter();
  const [activeNav, setActiveNav] = useState<NavSection>("overview");
  const [range, setRange] = useState<DateRangePreset>(initialData.range.preset);
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [data, setData] = useState<AnalyticsDashboardResponse>(initialData);
  const [loading, setLoading] = useState(false);

  // Separate protected subscriber management state
  const [showSubscribers, setShowSubscribers] = useState(false);
  const [subscribers, setSubscribers] = useState<ProtectedSubscriber[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);

  // UTM Campaign Link Builder state
  const [utmTarget, setUtmTarget] = useState("/games/backrooms-lost-in-time");
  const [utmSource, setUtmSource] = useState("tiktok");
  const [utmMedium, setUtmMedium] = useState("social");
  const [utmCampaign, setUtmCampaign] = useState("launch_teaser");
  const [utmCopied, setUtmCopied] = useState(false);

  const builtUtmUrl = (() => {
    const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
    const qs = new URLSearchParams();
    if (utmSource.trim()) qs.set("utm_source", utmSource.trim());
    if (utmMedium.trim()) qs.set("utm_medium", utmMedium.trim());
    if (utmCampaign.trim()) qs.set("utm_campaign", utmCampaign.trim());
    const query = qs.toString();
    return `${base}${utmTarget}${query ? `?${query}` : ""}`;
  })();

  function downloadCsv(filename: string, rows: string[][]) {
    const escapeCell = (val: string) =>
      `"${String(val ?? "").replace(/"/g, '""')}"`;
    const csv = rows.map((r) => r.map(escapeCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  async function handleCopyUtm() {
    try {
      await navigator.clipboard.writeText(builtUtmUrl);
      setUtmCopied(true);
      setTimeout(() => setUtmCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  }

  const fetchAnalytics = useCallback(
    async (nextRange: DateRangePreset, fromVal?: string, toVal?: string) => {
      setLoading(true);
      try {
        const qs = new URLSearchParams({ range: nextRange });
        if (nextRange === "custom" && fromVal && toVal) {
          qs.set("from", fromVal);
          qs.set("to", toVal);
        }
        const res = await fetch(`/api/developer/analytics?${qs.toString()}`, {
          cache: "no-store",
        });
        if (res.status === 401) {
          router.push("/developer/login");
          return;
        }
        if (res.ok) {
          const json = (await res.json()) as AnalyticsDashboardResponse;
          setData(json);
        }
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  // Auto-refresh every 30s when viewing Real-Time Activity
  useEffect(() => {
    if (activeNav !== "realtime") return;
    const timer = setInterval(() => {
      void fetchAnalytics(range, customFrom, customTo);
    }, 30000);
    return () => clearInterval(timer);
  }, [activeNav, range, customFrom, customTo, fetchAnalytics]);

  async function handleSignOut() {
    await fetch("/api/developer/auth", { method: "DELETE" });
    router.push("/developer/login");
    router.refresh();
  }

  async function handleLoadSubscribers() {
    if (showSubscribers) {
      setShowSubscribers(false);
      return;
    }
    setLoadingSubs(true);
    try {
      const res = await fetch("/api/developer/subscribers", {
        cache: "no-store",
      });
      if (res.status === 401) {
        router.push("/developer/login");
        return;
      }
      if (res.ok) {
        const json = (await res.json()) as {
          subscribers: ProtectedSubscriber[];
        };
        setSubscribers(json.subscribers || []);
        setShowSubscribers(true);
      }
    } finally {
      setLoadingSubs(false);
    }
  }

  const handleRangeChange = (next: DateRangePreset) => {
    setRange(next);
    if (next !== "custom") {
      void fetchAnalytics(next);
    }
  };

  return (
    <div className="min-h-screen bg-corp-bg text-corp-ink">
      {/* Top Corporate Admin Bar */}
      <header className="sticky top-0 z-30 border-b border-corp-border bg-corp-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1520px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center">
              <RRGamesLogo variant="compact" />
            </Link>
            <span className="h-4 w-px bg-corp-border" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-corp-silver">
              Developer Analytics
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 border border-corp-border bg-corp-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
              <Shield className="h-3 w-3 text-corp-silver" />
              <span>{adminLabel}</span>
            </span>

            <button
              type="button"
              onClick={() => void fetchAnalytics(range, customFrom, customTo)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 border border-corp-border bg-corp-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-corp-ink hover:border-corp-silver disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 border border-corp-border bg-corp-navy px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-corp-ink hover:border-corp-silver"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1520px] px-4 py-6 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Left Navigation Sidebar */}
        <aside className="mb-6 lg:col-span-3 lg:mb-0 xl:col-span-2">
          <nav
            aria-label="Developer analytics sections"
            className="flex gap-1.5 overflow-x-auto no-scrollbar border border-corp-border bg-corp-surface p-2 lg:flex-col"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`flex shrink-0 items-center gap-2.5 px-3 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "bg-corp-navy text-white border border-corp-navy-accent"
                      : "text-corp-muted hover:bg-corp-bg/60 hover:text-corp-ink border border-transparent"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Workspace */}
        <main className="lg:col-span-9 xl:col-span-10 space-y-6">
          {/* Date Range Filter Toolbar */}
          <div className="flex flex-col justify-between gap-4 border border-corp-border bg-corp-surface p-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-1.5">
              {RANGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleRangeChange(opt.id)}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    range === opt.id
                      ? "bg-corp-ink font-semibold text-corp-bg"
                      : "border border-corp-border bg-corp-bg text-corp-muted hover:text-corp-ink"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {range === "custom" && (
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="date"
                  value={customFrom}
                  onChange={(e) => setCustomFrom(e.target.value)}
                  className="border border-corp-border bg-corp-bg px-2.5 py-1.5 font-mono text-xs text-corp-ink"
                />
                <span className="font-mono text-xs text-corp-muted">to</span>
                <input
                  type="date"
                  value={customTo}
                  onChange={(e) => setCustomTo(e.target.value)}
                  className="border border-corp-border bg-corp-bg px-2.5 py-1.5 font-mono text-xs text-corp-ink"
                />
                <button
                  type="button"
                  disabled={!customFrom || !customTo || loading}
                  onClick={() =>
                    void fetchAnalytics("custom", customFrom, customTo)
                  }
                  className="bg-corp-navy px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white border border-corp-navy-accent hover:bg-corp-navy-accent disabled:opacity-50"
                >
                  Apply
                </button>
              </div>
            )}
          </div>

          {/* Honest Setup Notice When Supabase or Migrations Are Pending */}
          {data.setupMessage && (
            <div
              role="status"
              className="flex items-start gap-3 border border-corp-navy-accent bg-corp-navy/45 p-4 text-xs leading-relaxed text-corp-ink"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-corp-silver" />
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-corp-silver">
                  Analytics Storage Pending Configuration
                </p>
                <p className="mt-1 text-corp-muted">{data.setupMessage}</p>
              </div>
            </div>
          )}

          {/* SECTION: OVERVIEW & WEBSITE ANALYTICS */}
          {(activeNav === "overview" || activeNav === "website") && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Unique Visitors
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.overview.uniqueVisitors.toLocaleString()}
                  </p>
                  <div className="mt-2">
                    <DeltaBadge value={data.overview.deltas.uniqueVisitorsPct} />
                  </div>
                </div>

                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Total Page Views
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.overview.pageViews.toLocaleString()}
                  </p>
                  <div className="mt-2">
                    <DeltaBadge value={data.overview.deltas.pageViewsPct} />
                  </div>
                </div>

                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Sessions
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.overview.sessions.toLocaleString()}
                  </p>
                  <div className="mt-2">
                    <DeltaBadge value={data.overview.deltas.sessionsPct} />
                  </div>
                </div>

                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Avg. Session Duration
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {formatDuration(data.overview.avgSessionDurationSeconds)}
                  </p>
                  <div className="mt-2">
                    <DeltaBadge value={data.overview.deltas.avgDurationPct} />
                  </div>
                </div>
              </div>

              {/* Secondary KPIs */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
                <div className="border border-corp-border bg-corp-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                    Total Visitors
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold text-corp-ink">
                    {data.overview.totalVisitors.toLocaleString()}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                    Pages / Session
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold text-corp-ink">
                    {data.overview.pagesPerSession}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                    New Visitors
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold text-corp-ink">
                    {data.overview.newVisitors.toLocaleString()}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                    Returning Visitors
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold text-corp-ink">
                    {data.overview.returningVisitors.toLocaleString()}
                  </p>
                </div>
                <div className="col-span-2 border border-corp-border bg-corp-surface p-4 lg:col-span-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                    Bounce Rate
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold text-corp-ink">
                    {data.overview.bounceRatePercent}%
                  </p>
                  <DeltaBadge
                    value={data.overview.deltas.bounceRateDelta}
                    invertGood
                    suffix=" pts"
                  />
                </div>
              </div>

              {/* Trend Chart */}
              <div className="border border-corp-border bg-corp-surface p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold text-corp-ink">
                    Page Views Over Time
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    {data.range.preset} window
                  </span>
                </div>
                <TrafficChart series={data.dailySeries} />
              </div>

              {activeNav === "overview" && (
                <>
                  {/* Integration Health Strip */}
                  <div className="grid grid-cols-1 gap-3 border border-corp-border bg-corp-surface p-4 sm:grid-cols-2 lg:grid-cols-4 font-mono text-[11px]">
                    <div className="flex items-center justify-between border border-corp-border bg-corp-bg px-3.5 py-2.5">
                      <span className="text-corp-muted">Vercel Analytics</span>
                      <span className="text-emerald-400">ACTIVE</span>
                    </div>
                    <div className="flex items-center justify-between border border-corp-border bg-corp-bg px-3.5 py-2.5">
                      <span className="text-corp-muted">Supabase Analytics</span>
                      <span
                        className={
                          data.databaseConfigured && data.tablesReady
                            ? "text-emerald-400"
                            : "text-amber-300"
                        }
                      >
                        {data.databaseConfigured && data.tablesReady
                          ? "CONNECTED"
                          : "PENDING"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border border-corp-border bg-corp-bg px-3.5 py-2.5">
                      <span className="text-corp-muted">Steam Store Link</span>
                      <span
                        className={
                          SITE_CONFIG.backrooms.steamStoreUrl
                            ? "text-emerald-400"
                            : "text-corp-silver"
                        }
                      >
                        {SITE_CONFIG.backrooms.steamStoreUrl
                          ? "LIVE"
                          : "COMING SOON"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border border-corp-border bg-corp-bg px-3.5 py-2.5">
                      <span className="text-corp-muted">Game Socials</span>
                      <span className="text-corp-silver">
                        {
                          SITE_CONFIG.socials.filter((c) => c.active && c.url)
                            .length
                        }{" "}
                        / {SITE_CONFIG.socials.length} ACTIVE
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="border border-corp-border bg-corp-surface p-5">
                    <h3 className="font-display text-sm font-semibold text-corp-ink">
                      Top Pages
                    </h3>
                    {data.pages.length === 0 ? (
                      <p className="mt-4 font-mono text-xs text-corp-muted">
                        No page views recorded yet.
                      </p>
                    ) : (
                      <div className="mt-4 divide-y divide-corp-border text-xs">
                        {data.pages.slice(0, 5).map((p) => (
                          <div
                            key={p.path}
                            className="flex items-center justify-between py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-medium text-corp-ink">
                                {p.pageName}
                              </p>
                              <p className="font-mono text-[10px] text-corp-muted">
                                {p.path}
                              </p>
                            </div>
                            <span className="font-mono text-corp-silver">
                              {p.views} ({p.sharePercent}%)
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border border-corp-border bg-corp-surface p-5">
                    <h3 className="font-display text-sm font-semibold text-corp-ink">
                      Top Traffic Sources
                    </h3>
                    {data.trafficSources.length === 0 ? (
                      <p className="mt-4 font-mono text-xs text-corp-muted">
                        No traffic sources recorded yet.
                      </p>
                    ) : (
                      <div className="mt-4 divide-y divide-corp-border text-xs">
                        {data.trafficSources.slice(0, 5).map((s, idx) => (
                          <div
                            key={`${s.source}-${idx}`}
                            className="flex items-center justify-between py-2.5"
                          >
                            <span className="font-medium text-corp-ink">
                              {s.source}
                              {s.campaign ? ` (${s.campaign})` : ""}
                            </span>
                            <span className="font-mono text-corp-silver">
                              {s.sessions} sessions
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                </>
              )}
            </div>
          )}

          {/* SECTION: PAGE PERFORMANCE */}
          {activeNav === "pages" && (
            <div className="border border-corp-border bg-corp-surface">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-corp-border px-5 py-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-corp-ink">
                    Page-by-Page Performance
                  </h2>
                  <p className="mt-1 text-xs text-corp-muted">
                    Ranked by total views to compare R&amp;R Games corporate
                    pages against individual game pages.
                  </p>
                </div>
                {data.pages.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      downloadCsv("rr-games-page-performance.csv", [
                        [
                          "Page",
                          "URL",
                          "Views",
                          "Unique Visitors",
                          "Avg Engagement (s)",
                          "Share %",
                        ],
                        ...data.pages.map((p) => [
                          p.pageName,
                          p.path,
                          String(p.views),
                          String(p.uniqueVisitors),
                          String(p.avgEngagementSeconds),
                          String(p.sharePercent),
                        ]),
                      ])
                    }
                    className="inline-flex items-center gap-1.5 border border-corp-border bg-corp-bg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-corp-ink hover:border-corp-silver"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-corp-border bg-corp-navy/40 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                    <tr>
                      <th className="px-5 py-3">Page</th>
                      <th className="px-5 py-3">URL</th>
                      <th className="px-5 py-3 text-right">Views</th>
                      <th className="px-5 py-3 text-right">Unique</th>
                      <th className="px-5 py-3 text-right">Avg. Engagement</th>
                      <th className="px-5 py-3 text-right">% Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-corp-border">
                    {data.pages.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-8 text-center font-mono text-corp-muted"
                        >
                          No page performance records available for this period.
                        </td>
                      </tr>
                    ) : (
                      data.pages.map((p) => (
                        <tr key={p.path} className="hover:bg-corp-bg/40">
                          <td className="px-5 py-3.5 font-medium text-corp-ink">
                            {p.pageName}
                          </td>
                          <td className="px-5 py-3.5 font-mono text-corp-muted">
                            {p.path}
                          </td>
                          <td className="px-5 py-3.5 text-right font-mono text-corp-ink">
                            {p.views.toLocaleString()}
                          </td>
                          <td className="px-5 py-3.5 text-right font-mono text-corp-silver">
                            {p.uniqueVisitors.toLocaleString()}
                          </td>
                          <td className="px-5 py-3.5 text-right font-mono text-corp-muted">
                            {formatDuration(p.avgEngagementSeconds)}
                          </td>
                          <td className="px-5 py-3.5 text-right font-mono text-corp-ink">
                            {p.sharePercent}%
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION: TRAFFIC SOURCES & REFERRERS */}
          {activeNav === "sources" && (
            <div className="space-y-6">
              {/* Built-in UTM Campaign Link Generator */}
              <div className="border border-corp-border bg-corp-surface p-5">
                <div className="flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-corp-silver" />
                  <h2 className="font-display text-base font-bold text-corp-ink">
                    UTM Campaign Link Builder
                  </h2>
                </div>
                <p className="mt-1 text-xs text-corp-muted">
                  Generate tracked links for TikTok bios, YouTube descriptions,
                  or Steam announcements to measure exact visitor attribution.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                      Destination Page
                    </label>
                    <select
                      value={utmTarget}
                      onChange={(e) => setUtmTarget(e.target.value)}
                      className="mt-1.5 w-full border border-corp-border bg-corp-bg px-3 py-2 font-mono text-xs text-corp-ink"
                    >
                      <option value="/games/backrooms-lost-in-time">
                        /games/backrooms-lost-in-time
                      </option>
                      <option value="/">/ (Homepage)</option>
                      <option value="/games">/games</option>
                      <option value="/studio">/studio</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                      utm_source
                    </label>
                    <input
                      type="text"
                      value={utmSource}
                      onChange={(e) => setUtmSource(e.target.value)}
                      placeholder="tiktok"
                      className="mt-1.5 w-full border border-corp-border bg-corp-bg px-3 py-2 font-mono text-xs text-corp-ink"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                      utm_medium
                    </label>
                    <input
                      type="text"
                      value={utmMedium}
                      onChange={(e) => setUtmMedium(e.target.value)}
                      placeholder="social"
                      className="mt-1.5 w-full border border-corp-border bg-corp-bg px-3 py-2 font-mono text-xs text-corp-ink"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                      utm_campaign
                    </label>
                    <input
                      type="text"
                      value={utmCampaign}
                      onChange={(e) => setUtmCampaign(e.target.value)}
                      placeholder="launch_teaser"
                      className="mt-1.5 w-full border border-corp-border bg-corp-bg px-3 py-2 font-mono text-xs text-corp-ink"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2 border border-corp-border bg-corp-bg p-3 sm:flex-row sm:items-center sm:justify-between">
                  <code className="break-all font-mono text-xs text-corp-silver">
                    {builtUtmUrl}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyUtm}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 bg-corp-navy px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-corp-ink border border-corp-navy-accent hover:bg-corp-navy-accent"
                  >
                    {utmCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border border-corp-border bg-corp-surface">
              <div className="border-b border-corp-border px-5 py-4">
                <h2 className="font-display text-lg font-bold text-corp-ink">
                  Traffic Sources, Referrers &amp; UTM Campaigns
                </h2>
                <p className="mt-1 text-xs text-corp-muted">
                  Tracks Direct, Google, Bing, TikTok, Instagram, YouTube, X / Twitter,
                  Reddit, Steam, external referrers, and UTM campaign tags.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-corp-border bg-corp-navy/40 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                    <tr>
                      <th className="px-5 py-3">Source</th>
                      <th className="px-5 py-3">Medium</th>
                      <th className="px-5 py-3">Campaign</th>
                      <th className="px-5 py-3">Referrer</th>
                      <th className="px-5 py-3 text-right">Visitors</th>
                      <th className="px-5 py-3 text-right">Sessions</th>
                      <th className="px-5 py-3">Top Landing Page</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-corp-border">
                    {data.trafficSources.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-5 py-8 text-center font-mono text-corp-muted"
                        >
                          No referral or campaign traffic recorded yet.
                        </td>
                      </tr>
                    ) : (
                      data.trafficSources.map((s, idx) => (
                        <tr
                          key={`${s.source}-${idx}`}
                          className="hover:bg-corp-bg/40"
                        >
                          <td className="px-5 py-3.5 font-medium text-corp-ink">
                            {s.source}
                          </td>
                          <td className="px-5 py-3.5 font-mono text-corp-muted">
                            {s.medium || "—"}
                          </td>
                          <td className="px-5 py-3.5 font-mono text-corp-muted">
                            {s.campaign || "—"}
                          </td>
                          <td className="px-5 py-3.5 font-mono text-corp-muted">
                            {s.referrerDomain || "Direct"}
                          </td>
                          <td className="px-5 py-3.5 text-right font-mono text-corp-ink">
                            {s.visitors.toLocaleString()}
                          </td>
                          <td className="px-5 py-3.5 text-right font-mono text-corp-silver">
                            {s.sessions.toLocaleString()}
                          </td>
                          <td className="px-5 py-3.5 font-mono text-corp-muted">
                            {s.topLandingPage}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              </div>
            </div>
          )}

          {/* SECTION: VISITOR LOCATIONS & DEVICES */}
          {activeNav === "devices" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="border border-corp-border bg-corp-surface p-5">
                <h2 className="font-display text-base font-bold text-corp-ink">
                  Visitor Countries &amp; Regions
                </h2>
                <p className="mt-1 text-xs text-corp-muted">
                  Aggregated coarse geography only. Raw visitor IPs are never
                  stored.
                </p>
                {data.devices.countries.length === 0 ? (
                  <p className="mt-5 font-mono text-xs text-corp-muted">
                    No geographic data recorded yet.
                  </p>
                ) : (
                  <div className="mt-5 space-y-3">
                    {data.devices.countries.slice(0, 10).map((c, idx) => (
                      <div key={`${c.country}-${idx}`} className="space-y-1">
                        <div className="flex justify-between font-mono text-xs">
                          <span className="text-corp-ink">
                            {c.country}
                            {c.region ? ` · ${c.region}` : ""}
                          </span>
                          <span className="text-corp-silver">
                            {c.sessions} ({c.sharePercent}%)
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-corp-bg">
                          <div
                            className="h-full bg-corp-navy-accent"
                            style={{ width: `${Math.min(100, c.sharePercent)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="border border-corp-border bg-corp-surface p-5">
                  <h3 className="font-display text-base font-bold text-corp-ink">
                    Device Breakdown
                  </h3>
                  {data.devices.deviceTypes.length === 0 ? (
                    <p className="mt-4 font-mono text-xs text-corp-muted">
                      No device data yet.
                    </p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {data.devices.deviceTypes.map((d) => (
                        <div key={d.type} className="space-y-1">
                          <div className="flex justify-between font-mono text-xs uppercase">
                            <span className="text-corp-ink">{d.type}</span>
                            <span className="text-corp-silver">
                              {d.sessions} ({d.sharePercent}%)
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-corp-bg">
                            <div
                              className="h-full bg-corp-silver"
                              style={{ width: `${Math.min(100, d.sharePercent)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="border border-corp-border bg-corp-surface p-5">
                    <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-corp-silver">
                      Browsers
                    </h3>
                    {data.devices.browsers.length === 0 ? (
                      <p className="mt-3 font-mono text-xs text-corp-muted">
                        No data yet.
                      </p>
                    ) : (
                      <ul className="mt-3 space-y-2 text-xs">
                        {data.devices.browsers.map((b) => (
                          <li key={b.name} className="flex justify-between">
                            <span className="text-corp-ink">{b.name}</span>
                            <span className="font-mono text-corp-muted">
                              {b.sharePercent}%
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="border border-corp-border bg-corp-surface p-5">
                    <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-corp-silver">
                      Operating Systems
                    </h3>
                    {data.devices.operatingSystems.length === 0 ? (
                      <p className="mt-3 font-mono text-xs text-corp-muted">
                        No data yet.
                      </p>
                    ) : (
                      <ul className="mt-3 space-y-2 text-xs">
                        {data.devices.operatingSystems.map((o) => (
                          <li key={o.name} className="flex justify-between">
                            <span className="text-corp-ink">{o.name}</span>
                            <span className="font-mono text-corp-muted">
                              {o.sharePercent}%
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: REAL-TIME ACTIVITY */}
          {activeNav === "realtime" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-corp-border bg-corp-surface p-6">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                      Active Visitors (Last 5 Min)
                    </p>
                    <Clock className="h-4 w-4 text-corp-silver" />
                  </div>
                  <p className="mt-3 font-display text-4xl font-bold text-corp-ink">
                    {data.realtime.activeVisitors}
                  </p>
                  <p className="mt-2 font-mono text-[10px] text-corp-muted">
                    Auto-refreshes every 30 seconds while this tab is open.
                  </p>
                </div>

                <div className="border border-corp-border bg-corp-surface p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Active Landing Pages
                  </p>
                  {data.realtime.activeLandingPages.length === 0 ? (
                    <p className="mt-4 font-mono text-xs text-corp-muted">
                      No active sessions in the last 5 minutes.
                    </p>
                  ) : (
                    <ul className="mt-3 space-y-2 font-mono text-xs">
                      {data.realtime.activeLandingPages.map((lp) => (
                        <li key={lp.path} className="flex justify-between">
                          <span className="text-corp-ink">{lp.path}</span>
                          <span className="text-corp-silver">
                            {lp.sessions} active
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="border border-corp-border bg-corp-surface">
                <div className="border-b border-corp-border px-5 py-4">
                  <h2 className="font-display text-base font-bold text-corp-ink">
                    Recent Page-View Activity
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-corp-border bg-corp-navy/40 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                      <tr>
                        <th className="px-5 py-3">Page</th>
                        <th className="px-5 py-3">URL</th>
                        <th className="px-5 py-3">Source</th>
                        <th className="px-5 py-3 text-right">Timestamp (UTC)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-corp-border">
                      {data.realtime.recentPageViews.length === 0 ? (
                        <tr>
                          <td
                            colSpan={4}
                            className="px-5 py-8 text-center font-mono text-corp-muted"
                          >
                            No recent page-view activity recorded yet.
                          </td>
                        </tr>
                      ) : (
                        data.realtime.recentPageViews.map((rv, idx) => (
                          <tr key={`${rv.createdAt}-${idx}`}>
                            <td className="px-5 py-3 font-medium text-corp-ink">
                              {rv.pageName}
                            </td>
                            <td className="px-5 py-3 font-mono text-corp-muted">
                              {rv.path}
                            </td>
                            <td className="px-5 py-3 font-mono text-corp-silver">
                              {rv.source}
                            </td>
                            <td className="px-5 py-3 text-right font-mono text-corp-muted">
                              {new Date(rv.createdAt).toISOString().replace("T", " ").slice(0, 19)}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: GAME PAGE PERFORMANCE & INTERACTION TRACKING */}
          {activeNav === "games" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Backrooms Page Views
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.gamePerformance.backroomsPageViews.toLocaleString()}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Backrooms Unique Visitors
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.gamePerformance.backroomsUniqueVisitors.toLocaleString()}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Share of Site Traffic
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.gamePerformance.shareOfSiteTrafficPercent}%
                  </p>
                </div>
              </div>

              <div className="border border-corp-border bg-corp-surface">
                <div className="border-b border-corp-border px-5 py-4">
                  <h2 className="font-display text-base font-bold text-corp-ink">
                    Tracked Website Interactions
                  </h2>
                  <p className="mt-1 text-xs text-corp-muted">
                    Tracks real clicks on active controls (disabled social/Steam
                    placeholders are never counted as outbound visits).
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-corp-border bg-corp-navy/40 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                      <tr>
                        <th className="px-5 py-3">Event Name</th>
                        <th className="px-5 py-3 text-right">Occurrences</th>
                        <th className="px-5 py-3 text-right">Unique Users</th>
                        <th className="px-5 py-3">Page</th>
                        <th className="px-5 py-3 text-right">Last Recorded</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-corp-border">
                      {data.gamePerformance.events.length === 0 ? (
                        <tr>
                          <td
                            colSpan={5}
                            className="px-5 py-8 text-center font-mono text-corp-muted"
                          >
                            No interaction events recorded in this date range.
                          </td>
                        </tr>
                      ) : (
                        data.gamePerformance.events.map((ev) => (
                          <tr key={ev.eventName}>
                            <td className="px-5 py-3.5 font-mono text-corp-ink">
                              {ev.eventName}
                            </td>
                            <td className="px-5 py-3.5 text-right font-mono text-corp-ink">
                              {ev.totalOccurrences.toLocaleString()}
                            </td>
                            <td className="px-5 py-3.5 text-right font-mono text-corp-silver">
                              {ev.uniqueUsers.toLocaleString()}
                            </td>
                            <td className="px-5 py-3.5 font-mono text-corp-muted">
                              {ev.associatedPage}
                            </td>
                            <td className="px-5 py-3.5 text-right font-mono text-corp-muted">
                              {ev.lastOccurredAt
                                ? new Date(ev.lastOccurredAt)
                                    .toISOString()
                                    .replace("T", " ")
                                    .slice(0, 19)
                                : "—"}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: EMAIL REGISTRATIONS */}
          {activeNav === "registrations" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Total Registered
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.emailRegistrations.totalRegistered.toLocaleString()}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    New Today
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.emailRegistrations.newToday.toLocaleString()}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Last 7 / 30 Days
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.emailRegistrations.last7Days} /{" "}
                    {data.emailRegistrations.last30Days}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Conversion Rate
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-corp-ink">
                    {data.emailRegistrations.conversionRatePercent !== null
                      ? `${data.emailRegistrations.conversionRatePercent}%`
                      : "—"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Confirmed Registrations
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-corp-ink">
                    {data.emailRegistrations.confirmed}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Pending / Unconfirmed
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-corp-ink">
                    {data.emailRegistrations.unconfirmed}
                  </p>
                </div>
                <div className="border border-corp-border bg-corp-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Unsubscribed
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-corp-muted">
                    {data.emailRegistrations.unsubscribed}
                  </p>
                </div>
              </div>

              {/* Separate Protected Subscriber Management Drawer */}
              <div className="border border-corp-border bg-corp-surface p-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-display text-base font-bold text-corp-ink">
                      Protected Subscriber Management
                    </h2>
                    <p className="mt-1 text-xs text-corp-muted">
                      Subscriber email addresses are isolated from general
                      analytics charts and loaded only via a separate
                      admin-authenticated endpoint.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {showSubscribers && subscribers.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          downloadCsv("rr-games-subscribers.csv", [
                            [
                              "Email",
                              "Game",
                              "Form",
                              "Status",
                              "Registered At",
                            ],
                            ...subscribers.map((sub) => [
                              sub.email,
                              sub.game_slug,
                              sub.source_form || "early_access_notify",
                              sub.confirmation_status,
                              sub.registered_at,
                            ]),
                          ])
                        }
                        className="inline-flex shrink-0 items-center gap-1.5 border border-corp-border bg-corp-bg px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-corp-ink hover:border-corp-silver"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Export CSV</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleLoadSubscribers}
                      disabled={loadingSubs}
                      className="inline-flex shrink-0 items-center gap-2 border border-corp-navy-accent bg-corp-navy px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-corp-ink hover:bg-corp-navy-accent"
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span>
                        {loadingSubs
                          ? "Loading..."
                          : showSubscribers
                            ? "Hide Subscriber List"
                            : "Open Protected List"}
                      </span>
                    </button>
                  </div>
                </div>

                {showSubscribers && (
                  <div className="mt-5 overflow-x-auto border-t border-corp-border pt-4">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-corp-border bg-corp-bg font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                        <tr>
                          <th className="px-4 py-2.5">Email</th>
                          <th className="px-4 py-2.5">Game</th>
                          <th className="px-4 py-2.5">Status</th>
                          <th className="px-4 py-2.5 text-right">Registered</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-corp-border">
                        {subscribers.length === 0 ? (
                          <tr>
                            <td
                              colSpan={4}
                              className="px-4 py-6 text-center font-mono text-corp-muted"
                            >
                              No subscriber records found.
                            </td>
                          </tr>
                        ) : (
                          subscribers.map((sub) => (
                            <tr key={sub.id}>
                              <td className="px-4 py-2.5 font-mono text-corp-ink">
                                {sub.email}
                              </td>
                              <td className="px-4 py-2.5 font-mono text-corp-muted">
                                {sub.game_slug}
                              </td>
                              <td className="px-4 py-2.5 font-mono uppercase text-corp-silver">
                                {sub.confirmation_status}
                              </td>
                              <td className="px-4 py-2.5 text-right font-mono text-corp-muted">
                                {new Date(sub.registered_at)
                                  .toISOString()
                                  .slice(0, 10)}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
