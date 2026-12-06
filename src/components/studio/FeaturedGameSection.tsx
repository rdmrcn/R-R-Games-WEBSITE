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

export function FeaturedGameSection() {
  const featured = STUDIO_GAMES.find((g) => g.featured) || STUDIO_GAMES[0];
  const yellowRooms = BLIT_ASSETS.level1;

  return (
    <section
      id="featured-game"
      className="scroll-mt-20 border-b border-corp-border bg-corp-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        {/* Clean Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#e5cd77]">
            Upcoming Featured Game &middot; Flagship Steam Project
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
            Now in Active Development
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
            Our flagship cooperative horror title currently in production for PC
            on Steam — with its own dedicated retro archive site, screenshots,
            22-second teaser video, and early-release research list.
          </p>
        </div>

        {/* Single Unified Widescreen Yellow Rooms Showcase + Bold Geometric Infinity-Clock Title */}
        <div className="mt-10 overflow-hidden border border-[#4a4330] bg-[#0e0f12] shadow-2xl shadow-black/50">
          <Link
            href={featured.href}
            onClick={() =>
              trackEvent("backrooms_card_click", {
                source: "featured_yellow_rooms_card",
                game: featured.slug,
              })
            }
            className="group relative block aspect-[16/9] w-full overflow-hidden bg-black sm:aspect-[21/10]"
          >
            <Image
              src={yellowRooms.src}
              alt={yellowRooms.alt}
              fill
              sizes="(max-width: 1240px) 100vw, 1200px"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />

            {/* Balanced Cinematic Gradient Keeping the Yellow Rooms Atmospheric & Crisp */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/35 to-black/25"
            />

            {/* Top Status Strip with Steam Logo */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.18em] sm:px-8 sm:py-5">
              <span className="inline-flex items-center gap-2 border border-[#e5cd77]/55 bg-[#0e0f12]/80 px-3 py-1.5 text-[#f3de8a] backdrop-blur-xs">
                <SteamLogo className="h-3.5 w-3.5" />
                <span>Upcoming Steam Release &middot; PC</span>
              </span>
              <span className="hidden items-center gap-1.5 border border-white/20 bg-[#0e0f12]/75 px-3 py-1.5 text-corp-ink transition-colors group-hover:border-[#f3de8a] group-hover:text-[#f3de8a] sm:inline-flex">
                <span>Open Official Game Portal</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* Center-Bottom Bold White Geometric Title with Infinity-Clock "OO" */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-7 text-center sm:px-10 sm:pb-10">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#e5cd77]/90 sm:text-[11px]">
                R&amp;R Games Presents
              </p>

              <BackroomsInfinityTitle />

              <p className="mt-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#e0d8c0] sm:text-xs">
                Stay quiet. Stay together. Stay lost in time.
              </p>
            </div>
          </Link>

          {/* Clean Symmetric 3-Column Details & Primary CTA Footer */}
          <div className="grid grid-cols-1 divide-y divide-corp-border border-t border-[#3b3729] bg-[#14171f] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="p-6 lg:col-span-5 lg:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-corp-silver">
                Overview
              </p>
              <p className="mt-2 text-sm leading-relaxed text-corp-muted">
                {featured.summary}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 p-6 lg:col-span-3 lg:grid-cols-1 lg:gap-3 lg:p-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                  Genre &amp; Mode
                </p>
                <p className="mt-1 text-sm font-medium text-corp-ink">
                  {featured.genre} &middot; {featured.players}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                  Release Platform
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#f3de8a]">
                  <SteamLogo className="h-3.5 w-3.5" />
                  <span>{featured.platform}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col items-stretch justify-center gap-2.5 p-6 lg:col-span-4 lg:p-7">
              <Link
                href={featured.href}
                onClick={() =>
                  trackEvent("backrooms_card_click", {
                    source: "featured_explore_button",
                    game: featured.slug,
                  })
                }
                className="group inline-flex items-center justify-center gap-2.5 bg-[#e5cd77] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#111318] transition-colors hover:bg-[#f5e39d]"
              >
                <span>Enter Backrooms: Lost In Time</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                Screenshots &middot; Teaser Video &middot; M.E.G. Research List
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
