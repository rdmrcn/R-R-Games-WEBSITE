import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BLIT_ASSETS, type GameAsset } from "@/data/assets";
import { BLIT_STORY } from "@/data/backrooms";
import { SITE_CONFIG } from "@/config/site";
import { TikTokIcon } from "@/components/icons/BrandIcons";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";

interface BackroomsHeroProps {
  onSelectAsset: (asset: GameAsset) => void;
}

export function BackroomsHero({ onSelectAsset }: BackroomsHeroProps) {
  return (
    <section className="border-b border-archive-dark-rule bg-archive-dark text-studio-ink">
      <div className="mx-auto max-w-[1380px] px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:px-10 lg:pb-20 lg:pt-20">
        {/* Top Studio Attribution & File Stamp */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-archive-dark-rule pb-5">
          <div className="inline-flex items-center gap-3">
            <RRGamesLogo variant="compact" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-studio-muted">
              Presents
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-archive-ochre">
            M.E.G. ARCHIVES // TERMINAL 07
          </span>
        </div>

        {/* Title & Survival Lead */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-semibold leading-[0.98] tracking-[-0.04em] text-studio-ink sm:text-6xl lg:text-[4.65rem]">
              BACKROOMS:
              <span className="block text-archive-ochre">LOST IN TIME</span>
            </h1>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-studio-muted sm:text-sm">
              {BLIT_STORY.tagline}
            </p>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-sm leading-relaxed text-studio-ink/80 sm:text-base">
              Trapped inside the Backrooms with your fellow M.E.G. researchers.
              Explore distinct levels, investigate anomalies, manage scarce
              resources, and survive unknown entities to find a way out.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#early-access"
                className="inline-flex items-center justify-center bg-archive-ochre px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-archive-ink transition-colors hover:bg-archive-paper"
              >
                Join the Research List
              </a>

              <a
                href={SITE_CONFIG.social.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-archive-dark-rule bg-archive-dark-panel px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-studio-ink transition-colors hover:border-archive-ochre hover:text-archive-ochre"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
                <span>TikTok {SITE_CONFIG.social.tiktok.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        {/* Monumental Unobstructed Hero Gameplay Plate (Zero Overlays on Art) */}
        <div className="mt-12 border border-archive-dark-rule bg-[#0b0b0a]">
          <div className="flex items-center justify-between gap-2 border-b border-archive-dark-rule px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-studio-muted">
            <span className="truncate">
              CAPTURE 00 // LEVEL SEWERS
              <span className="hidden sm:inline"> &mdash; IN-GAME FOOTAGE</span>
            </span>
            <button
              type="button"
              onClick={() => onSelectAsset(BLIT_ASSETS.levelSewers)}
              className="shrink-0 text-archive-ochre hover:text-studio-ink transition-colors"
            >
              <span className="sm:hidden">[ZOOM]</span>
              <span className="hidden sm:inline">[INSPECT FULL FRAME]</span>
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

          {/* Grounded Metadata Strip */}
          <div className="grid grid-cols-1 divide-y divide-archive-dark-rule border-t border-archive-dark-rule font-mono text-[11px] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="uppercase tracking-[0.16em] text-studio-muted">
                Developer
              </span>
              <span className="text-studio-ink">R&amp;R Games</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="uppercase tracking-[0.16em] text-studio-muted">
                Experience
              </span>
              <span className="text-studio-ink">
                Single-Player &amp; Co-op Horror
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="uppercase tracking-[0.16em] text-studio-muted">
                Status
              </span>
              <span className="text-archive-ochre">In Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
