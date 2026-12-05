"use client";

import React from "react";
import Image from "next/image";
import { BLIT_ASSETS, type GameAsset } from "@/data/assets";
import { BRAND_ASSETS } from "@/data/branding";
import { BLIT_STORY } from "@/data/backrooms";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";

interface BackroomsHeroProps {
  onSelectAsset: (asset: GameAsset) => void;
}

export function BackroomsHero({ onSelectAsset }: BackroomsHeroProps) {
  return (
    <section
      id="top"
      className="border-b border-blit-dark-rule bg-[#080807] text-blit-ivory"
    >
      <div className="mx-auto max-w-[1380px] px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-10 lg:pb-24 lg:pt-16">
        {/* Publisher Attribution Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-blit-dark-rule pb-4">
          <div className="inline-flex items-center gap-3">
            <RRGamesLogo variant="compact" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blit-grey">
              Presents
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-blit-yellow">
            M.E.G. ARCHIVES // TERMINAL 07
          </span>
        </div>

        {/* Centerpiece Illustrated Game Logo + Survival Lead */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h1 className="sr-only">Backrooms: Lost In Time</h1>
            <div className="relative mx-auto w-full max-w-[640px] lg:mx-0">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080807]">
                <Image
                  src={BRAND_ASSETS.blitLogoDimensionalWebp}
                  alt="Backrooms: Lost In Time official illustrated game logo"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blit-yellow">
              {BLIT_STORY.tagline}
            </p>

            <p className="text-base leading-relaxed text-blit-paper/90 sm:text-[17px]">
              Step into the Backrooms as an M.E.G. research scientist stranded
              far from safety. Explore unfamiliar levels, investigate anomalies,
              manage scarce supplies, and cooperate with friends to survive
              unknown entities and find a way out.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#early-access"
                className="inline-flex items-center justify-center bg-blit-yellow px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blit-black transition-colors hover:bg-blit-ivory"
              >
                Join the Research List
              </a>

              <a
                href="#steam-wishlist"
                className="inline-flex items-center justify-center border border-blit-dark-rule bg-blit-charcoal px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-blit-ivory transition-colors hover:border-blit-yellow hover:text-blit-yellow"
              >
                Steam Release Info
              </a>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-blit-dark-rule pt-5 font-mono text-[11px]">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-blit-grey">
                  Studio
                </dt>
                <dd className="mt-1 text-blit-ivory">R&amp;R Games</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-blit-grey">
                  Play Mode
                </dt>
                <dd className="mt-1 text-blit-ivory">Solo &amp; Co-op</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-blit-grey">
                  Release
                </dt>
                <dd className="mt-1 text-blit-yellow">Upcoming</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Unobstructed Widescreen Gameplay Capture */}
        <div className="mt-12 border border-blit-dark-rule bg-blit-black">
          <div className="flex items-center justify-between gap-2 border-b border-blit-dark-rule px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-blit-grey">
            <span className="truncate">
              IN-GAME CAPTURE // LEVEL SEWERS
            </span>
            <button
              type="button"
              onClick={() => onSelectAsset(BLIT_ASSETS.levelSewers)}
              className="shrink-0 text-blit-yellow hover:text-white transition-colors"
            >
              [INSPECT FULL FRAME]
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSelectAsset(BLIT_ASSETS.levelSewers)}
            aria-label="Inspect full screenshot of Level Sewers"
            className="group relative block aspect-[16/9] w-full overflow-hidden bg-black text-left"
          >
            <Image
              src={BLIT_ASSETS.levelSewers.src}
              alt={BLIT_ASSETS.levelSewers.alt}
              fill
              priority
              sizes="(max-width: 1380px) 100vw, 1320px"
              className="object-cover object-[center_42%] transition-transform duration-700 ease-out group-hover:scale-[1.012]"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
