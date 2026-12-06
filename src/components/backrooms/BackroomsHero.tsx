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
    <header className="border-b-2 border-[#595444] bg-[#c9c2ab] p-2.5 sm:p-3.5">
      {/* Retro Caution Hazard Top Trim */}
      <div className="retro-hazard-bar h-2 w-full border border-[#1a1810]" />

      {/* Main Dark CRT Masthead Frame */}
      <div className="retro-inset-dark retro-crt-scanlines mt-2 p-4 sm:p-6">
        {/* Top Attribution Line */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#343228] pb-3 font-mono text-[10px] uppercase tracking-[0.16em]">
          <div className="inline-flex items-center gap-2.5">
            <RRGamesLogo variant="compact" />
            <span className="text-[#9e9881]">// PRESENTS</span>
          </div>
          <span className="border border-[#695a2c] bg-[#211d11] px-2 py-0.5 text-[#e6c96c]">
            CLASSIFICATION: PUBLIC ARCHIVE &middot; TERMINAL 07
          </span>
        </div>

        {/* Masthead Grid: Official Game Logo + Retro Dossier Summary */}
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h1 className="sr-only">Backrooms: Lost In Time</h1>
            <div className="relative mx-auto w-full max-w-[820px] border border-[#3a3629] bg-[#080807] p-2.5 lg:mx-0">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080807]">
                <Image
                  src={BRAND_ASSETS.blitLogoDimensionalWebp}
                  alt="Backrooms: Lost In Time official illustrated game logo"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5 font-mono">
            <div className="border border-[#5c4f28] bg-[#19170f] px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#ecd278] sm:text-[13px]">
              &raquo; {BLIT_STORY.tagline}
            </div>

            <p className="font-sans text-[15px] leading-relaxed text-[#e5e0cb] sm:text-base">
              Step into the Backrooms as an M.E.G. research scientist stranded
              far from safety. Explore unfamiliar levels, investigate anomalies,
              manage scarce supplies, and cooperate with friends to survive
              unknown entities and find a way out.
            </p>

            {/* Classic Tactile 3D Bevel Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#early-access"
                className="retro-btn-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] sm:text-[13px]"
              >
                [ JOIN RESEARCH LIST ]
              </a>
              <a
                href="#teaser"
                className="retro-btn-primary px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] sm:text-[13px]"
              >
                [ &#9654; TAPE-07 VIDEO ]
              </a>
              <a
                href="#steam-wishlist"
                className="retro-btn px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] sm:text-[13px]"
              >
                [ STEAM INFO ]
              </a>
            </div>

            {/* Classic 2x2 HTML Metadata Table */}
            <table className="w-full border-collapse border border-[#3d3a2f] text-xs uppercase tracking-[0.1em]">
              <tbody>
                <tr className="border-b border-[#3d3a2f]">
                  <th className="w-1/2 border-r border-[#3d3a2f] bg-[#151814] px-3 py-2 text-left font-normal text-[#9e9881]">
                    DEVELOPER / PUBLISHER
                  </th>
                  <td className="bg-[#0e110e] px-3 py-2 font-semibold text-[#f3eee0]">
                    R&amp;R GAMES
                  </td>
                </tr>
                <tr className="border-b border-[#3d3a2f]">
                  <th className="border-r border-[#3d3a2f] bg-[#151814] px-3 py-2 text-left font-normal text-[#9e9881]">
                    PLAY MODE
                  </th>
                  <td className="bg-[#0e110e] px-3 py-2 font-semibold text-[#f3eee0]">
                    SOLO &amp; CO-OP
                  </td>
                </tr>
                <tr>
                  <th className="border-r border-[#3d3a2f] bg-[#151814] px-3 py-2 text-left font-normal text-[#9e9881]">
                    PLATFORM / STATUS
                  </th>
                  <td className="bg-[#0e110e] px-3 py-2 font-semibold text-[#e6c96c]">
                    STEAM (PC) &middot; UPCOMING
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Classic Old-Web Scrolling Notice Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border border-[#3a382c] bg-[#141712] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.1em] text-[#c7c1aa]">
          <span>
            <strong className="text-[#e6c96c]">NOTICE:</strong> SELECTED LEAKED
            LEVEL CAPTURES DECLASSIFIED &mdash; MORE UNANNOUNCED SECTORS REMAIN
            CLASSIFIED.
          </span>
          <button
            type="button"
            onClick={() => onSelectAsset(BLIT_ASSETS.levelSewers)}
            className="text-[#8fb7e8] underline underline-offset-2 hover:text-[#f5e39a]"
          >
            [VIEW LEAD CAPTURE: LEVEL SEWERS 1389&times;765]
          </button>
        </div>
      </div>
    </header>
  );
}
