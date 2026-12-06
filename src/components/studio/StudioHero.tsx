"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";
import { trackEvent } from "@/lib/analytics/client";

const STUDIO_PILLARS = [
  { label: "01", title: "Multiplayer Games", tag: "Co-op & Networked" },
  { label: "02", title: "High-Quality Horror", tag: "Atmospheric Survival" },
  { label: "03", title: "Mobile Games", tag: "Responsive Play" },
  { label: "04", title: "Automation Projects", tag: "Tools & Systems" },
];

export function StudioHero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-corp-border bg-corp-bg text-corp-ink"
    >
      {/* Subtle Symmetric Top Radial Studio Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(52,68,92,0.34),transparent_75%)]"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        {/* Clean Centered Executive Studio Hero */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-3 border border-corp-border bg-corp-surface/90 px-4 py-2">
            <RRGamesLogo variant="compact" />
            <span className="h-3.5 w-px bg-corp-border" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-corp-silver">
              Independent Game Studio
            </span>
          </div>

          <h1 className="mt-8 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-corp-ink sm:text-5xl lg:text-[3.85rem]">
            INDEPENDENT WORLDS.
            <span className="mt-1 block text-corp-silver">
              DISTINCTIVE EXPERIENCES.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-corp-muted sm:text-[17px]">
            R&amp;R Games is an independent game development and software studio
            focused on{" "}
            <span className="text-corp-ink">multiplayer games</span>,{" "}
            <span className="text-corp-ink">high-quality horror games</span>,{" "}
            <span className="text-corp-ink">mobile games</span>, and{" "}
            <span className="text-corp-ink">automation projects</span>.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={SITE_CONFIG.featuredGamePath}
              onClick={() =>
                trackEvent("backrooms_card_click", {
                  source: "hero_primary_cta",
                })
              }
              className="inline-flex items-center gap-2.5 bg-corp-ink px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-corp-bg transition-colors hover:bg-corp-silver"
            >
              <span>Explore Backrooms: Lost In Time</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="/#vision"
              onClick={() =>
                trackEvent("nav_click", { target: "hero_studio_focus" })
              }
              className="inline-flex items-center gap-2 border border-corp-border bg-corp-surface px-6 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-corp-ink transition-colors hover:border-corp-silver hover:bg-corp-navy"
            >
              <span>Explore Our Studio</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Clean Symmetric 4-Column Studio Focus Summary Strip */}
        <div className="mt-16 grid grid-cols-1 gap-px border border-corp-border bg-corp-border sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_PILLARS.map((item) => (
            <div
              key={item.label}
              className="bg-corp-surface px-6 py-5 text-center transition-colors hover:bg-corp-navy/50"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-corp-muted">
                {item.label} &middot; {item.tag}
              </p>
              <p className="mt-1.5 font-display text-sm font-semibold text-corp-ink sm:text-[15px]">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
