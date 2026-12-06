"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GALLERY_ASSETS, type GameAsset } from "@/data/assets";

interface BackroomsGallerySectionProps {
  onSelectAsset: (asset: GameAsset) => void;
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
}: BackroomsGallerySectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const visibleAssets =
    filter === "All"
      ? GALLERY_ASSETS
      : GALLERY_ASSETS.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="scroll-mt-32 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
        <span>INDEX OF /PHOTOS/ &mdash; FIELD CAPTURES ({visibleAssets.length} FILES)</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-3.5 text-[#171612] sm:p-5">
        <div className="flex flex-col justify-between gap-3 border-b border-[#8e8772] pb-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
              [SECTION 5.0] // EVIDENCE CONTACT SHEET
            </p>
            <h2 className="mt-0.5 font-mono text-xl font-bold text-[#14130f] sm:text-2xl">
              Screenshots &amp; Field Captures
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery captures"
            className="flex flex-wrap gap-1.5 font-mono text-[10px] font-bold uppercase"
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
                  className={`px-2.5 py-1 ${
                    active ? "retro-btn-primary" : "retro-btn"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Classic Contact-Sheet Photo Directory Grid */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleAssets.map((asset, idx) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => onSelectAsset(asset)}
              className="retro-inset group flex flex-col bg-[#e9e2ce] p-2 text-left transition-colors hover:bg-[#f6f1e1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18355c]"
            >
              <div className="mb-1.5 flex items-center justify-between border-b border-[#9d957e] pb-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[#4c483b]">
                <span className="font-bold text-[#102542]">
                  IMG_{String(idx + 1).padStart(2, "0")}.PNG
                </span>
                <span>
                  {asset.width}&times;{asset.height}
                </span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#2c2a22] bg-black">
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 260px"
                  className="object-cover"
                  style={{ objectPosition: asset.objectPosition }}
                />
              </div>

              <div className="mt-2 flex flex-1 flex-col justify-between">
                <p className="font-mono text-xs font-bold text-[#103673] underline decoration-[#103673]/50 underline-offset-2 group-hover:text-[#7c2511]">
                  {asset.title}
                </p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#3a372e]">
                  {asset.caption}
                </p>
                <p className="mt-1.5 font-mono text-[9px] uppercase text-[#6a6453]">
                  DIR: /{asset.category.toUpperCase()} &middot; [CLICK TO ZOOM]
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
