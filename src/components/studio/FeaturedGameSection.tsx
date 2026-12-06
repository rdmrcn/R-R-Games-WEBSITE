"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { STUDIO_GAMES } from "@/data/games";
import { BLIT_ASSETS } from "@/data/assets";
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
            Upcoming Featured Game
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
            Now in Active Development
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
            Our debut commercial release under R&amp;R Games, featuring its own
            dedicated game portal, screenshots, teaser video, and early-release
            list.
          </p>
        </div>

        {/* Single Unified Widescreen Featured Card with Yellow Rooms PNG + Attention-Getting Cinema Title */}
        <div className="mt-10 overflow-hidden border border-[#4a4330] bg-[#0e0f12] shadow-2xl shadow-black/50">
          {/* Interactive Yellow Rooms Hero Plate */}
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
              priority
              sizes="(max-width: 1240px) 100vw, 1200px"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />

            {/* Balanced Cinematic Bottom Gradient for Crisp High-Contrast Display Typography */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/45 to-black/20"
            />

            {/* Top Status Corner Strip */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.18em] sm:px-8 sm:py-5">
              <span className="border border-[#e5cd77]/55 bg-[#0e0f12]/80 px-3 py-1 text-[#f3de8a] backdrop-blur-xs">
                Upcoming Release &middot; PC (Steam)
              </span>
              <span className="hidden items-center gap-1.5 border border-white/20 bg-[#0e0f12]/75 px-3 py-1 text-corp-ink transition-colors group-hover:border-[#f3de8a] group-hover:text-[#f3de8a] sm:inline-flex">
                <span>Open Official Game Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* Bottom Attention-Getting Display Typography Lockup */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-7 text-center sm:px-10 sm:pb-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#e5cd77]/90 sm:text-[11px]">
                R&amp;R Games Presents
              </p>
              <h3 className="mt-2 font-cinema text-3xl font-bold uppercase tracking-[0.12em] text-[#f5e39d] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
                BACKROOMS
                <span className="mt-1 block text-xl font-semibold tracking-[0.28em] text-[#f3eee0] sm:text-2xl lg:text-3xl">
                  LOST IN TIME
                </span>
              </h3>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#d9cfb2] sm:text-xs">
                Stay quiet. Stay together. Stay lost in time.
              </p>
            </div>
          </Link>

          {/* Clean Symmetric 3-Column Details & Primary Link Footer */}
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
                  Release Status
                </p>
                <p className="mt-1 text-sm font-medium text-[#f3de8a]">
                  {featured.status} &middot; {featured.platform}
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
                className="group inline-flex items-center justify-center gap-2.5 bg-[#e5cd77] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#111318] transition-colors hover:bg-[#f5e39d]"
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
