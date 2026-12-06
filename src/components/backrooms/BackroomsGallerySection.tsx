"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { GALLERY_ASSETS, type GameAsset } from "@/data/assets";

interface BackroomsGallerySectionProps {
  onSelectAsset: (asset: GameAsset) => void;
  selectedAssetId?: string | null;
}

const CATEGORIES = [
  "All",
  "Levels",
  "Entities",
  "Co-op",
  "M.E.G. Terminal",
] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function BackroomsGallerySection({
  onSelectAsset,
  selectedAssetId = null,
}: BackroomsGallerySectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const visibleAssets =
    filter === "All"
      ? GALLERY_ASSETS
      : GALLERY_ASSETS.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="scroll-mt-48 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
        <span>
          INDEX OF /PHOTOS/ &mdash; FIELD CAPTURES ({visibleAssets.length} FILES)
        </span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#ece5d0] p-4 text-[#171612] sm:p-6">
        <div className="flex flex-col justify-between gap-3 border-b-2 border-[#7e7762] pb-3.5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#18355c]">
              [SECTION 5.0] // EVIDENCE CONTACT SHEET
            </p>
            <h2 className="mt-0.5 font-mono text-xl font-bold text-[#14130f] sm:text-2xl">
              Screenshots &amp; Field Captures
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery captures"
            className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`px-3 py-1.5 ${
                    active ? "retro-btn-primary" : "retro-btn"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Darker-Toned, Clearly Selectable Retro Contact-Sheet Photo Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleAssets.map((asset, idx) => {
            const isSelected = selectedAssetId === asset.id;
            return (
              <button
                key={asset.id}
                type="button"
                onClick={() => onSelectAsset(asset)}
                className={`retro-photo-card group flex flex-col overflow-hidden text-left ${
                  isSelected ? "retro-photo-card-selected" : ""
                }`}
              >
                {/* Dark Industrial File Header Bar (Turns Active Navy + Gold on Hover/Select) */}
                <div
                  className={`flex items-center justify-between border-b-2 border-[#1e1d17] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                    isSelected
                      ? "bg-[#102542] text-[#f5e39d]"
                      : "bg-[#262822] text-[#e6dfc7] group-hover:bg-[#102542] group-hover:text-[#f5e39d]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 bg-[#d4b85e]" />
                    <span>IMG_{String(idx + 1).padStart(2, "0")}.PNG</span>
                  </span>
                  <span className="text-[10px] opacity-85">
                    {asset.width}&times;{asset.height}
                  </span>
                </div>

                {/* Recessed Dark-Matted Photo Frame with Crisp Hover Zoom Pill */}
                <div className="bg-[#1b1c18] p-2">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#4a473a] bg-black">
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      style={{ objectPosition: asset.objectPosition }}
                    />
                    <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 border border-[#f5e39d]/80 bg-[#0d1422]/90 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#f5e39d] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ZoomIn className="h-3 w-3" />
                      <span>Inspect</span>
                    </span>
                  </div>
                </div>

                {/* Darker Warm Parchment Metadata Footer */}
                <div className="flex flex-1 flex-col justify-between p-3">
                  <div>
                    <p className="font-mono text-sm font-bold text-[#102542] underline decoration-[#102542]/50 underline-offset-2 transition-colors group-hover:text-[#7c2511] group-hover:decoration-[#7c2511]">
                      {asset.title}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#29261e]">
                      {asset.caption}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#8a826a] pt-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                    <span className="text-[#433e32]">
                      DIR: /{asset.category.toUpperCase()}
                    </span>
                    <span className="bg-[#262822] px-2 py-0.5 text-[#f3de8a] transition-colors group-hover:bg-[#102542] group-hover:text-white">
                      [OPEN &rarr;]
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
