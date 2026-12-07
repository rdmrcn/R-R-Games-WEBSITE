"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { STUDIO_GAMES } from "@/data/games";
import { BLIT_ASSETS } from "@/data/assets";
import { SteamLogo } from "@/components/icons/BrandIcons";
import { BackroomsInfinityTitle } from "./BackroomsInfinityTitle";
import { trackEvent } from "@/lib/analytics/client";

/**
 * Full-bleed AAA studio flagship spotlight (Remedy / Bloober Team architecture).
 * Gives Backrooms: Lost In Time a commanding edge-to-edge stage directly on the homepage.
 */
export function FeaturedGameSection() {
  const featured = STUDIO_GAMES.find((g) => g.featured) || STUDIO_GAMES[0];
  const yellowRooms = BLIT_ASSETS.level1;

  return (
    <section
      id="featured-game"
      className="scroll-mt-16 relative overflow-hidden border-b border-white/[0.08] bg-[#08090b] text-white"
    >
      {/* Full-Bleed Edge-to-Edge Yellow Rooms Key Art */}
      <div className="relative min-h-[640px] w-full sm:min-h-[700px] lg:min-h-[760px]">
        <Image
          src={yellowRooms.src}
          alt={yellowRooms.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Multi-stop cinematic depth vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-[#08090b]/45 to-[#08090b]/75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_48%,transparent_20%,rgba(8,9,11,0.72)_100%)]"
        />

        {/* Foreground Stage Content */}
        <div className="relative mx-auto flex min-h-[640px] max-w-[1440px] flex-col justify-between px-4 py-12 sm:min-h-[700px] sm:px-6 sm:py-16 lg:min-h-[760px] lg:px-10">
          {/* Top Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 border border-[#e5cd77]/50 bg-[#090a0c]/80 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f3de8a] backdrop-blur-md">
              <SteamLogo className="h-4 w-4" />
              <span>04 // Now in Active Development &middot; Steam PC</span>
            </div>

            <Link
              href={featured.href}
              onClick={() =>
                trackEvent("backrooms_card_click", {
                  source: "featured_top_link",
                  game: featured.slug,
                })
              }
              className="hidden items-center gap-1.5 border border-white/20 bg-[#090a0c]/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white backdrop-blur-md transition-colors hover:border-[#f3de8a] hover:text-[#f3de8a] sm:inline-flex"
            >
              <span>Open Official Game Portal</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Center Monumental Title Lockup + Primary CTA */}
          <div className="mx-auto my-12 flex max-w-4xl flex-col items-center text-center">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[#e5cd77]/90">
              R&amp;R Games Presents
            </p>

            <BackroomsInfinityTitle />

            <p className="mt-5 font-mono text-xs uppercase tracking-[0.24em] text-[#ece4cb] sm:text-sm">
              Stay quiet. Stay together. Stay lost in time.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#d2d5dc] sm:text-base">
              {featured.summary}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={featured.href}
                onClick={() =>
                  trackEvent("backrooms_card_click", {
                    source: "featured_explore_button",
                    game: featured.slug,
                  })
                }
                className="group inline-flex items-center gap-3 bg-[#e5cd77] px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0b0c0e] shadow-xl shadow-black/50 transition-all hover:bg-[#f6e6a6]"
              >
                <span>Enter Backrooms: Lost In Time</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/news"
                className="inline-flex items-center gap-2 border border-white/25 bg-[#090a0c]/75 px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-white backdrop-blur-md transition-colors hover:border-[#f3de8a] hover:text-[#f3de8a]"
              >
                <span>Early Access: Feb &ndash; March</span>
              </Link>
            </div>
          </div>

          {/* Bottom Translucent Studio Spec Strip */}
          <div className="grid grid-cols-1 divide-y divide-white/[0.1] border border-white/[0.12] bg-[#090b0f]/80 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-4 text-center sm:text-left">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                Genre &amp; Mode
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {featured.genre} &middot; {featured.players}
              </p>
            </div>
            <div className="px-6 py-4 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                Primary Platform
              </p>
              <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#f3de8a]">
                <SteamLogo className="h-4 w-4" />
                <span>{featured.platform}</span>
              </p>
            </div>
            <div className="px-6 py-4 text-center sm:text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                Approximate Early Access
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Feb &ndash; March &middot; Early Access Notify Open
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
