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
    <section
      id="gallery"
      className="border-b border-archive-dark-rule bg-archive-dark-panel py-20 text-studio-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-archive-dark-rule pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-archive-ochre">
              DOCUMENT 05 // PHOTOGRAPHIC CONTACT SHEET
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-studio-ink sm:text-4xl">
              Screenshots &amp; Media Gallery
            </h2>
          </div>

          {/* Minimal Underlined Editorial Filters (Zero Pill Clutter) */}
          <div
            role="tablist"
            aria-label="Filter gallery captures"
            className="flex flex-wrap gap-5"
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
                  className={`pb-1 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "border-b-2 border-archive-ochre text-archive-ochre"
                      : "text-studio-muted hover:text-studio-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Contact Sheet Grid — Asymmetric 2+3+2 Layout (Zero Orphan Rows) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {visibleAssets.map((asset, idx) => {
            const spanClass =
              filter === "All"
                ? idx < 2 || idx >= 5
                  ? "lg:col-span-3"
                  : "lg:col-span-2"
                : visibleAssets.length === 1
                  ? "sm:col-span-2 lg:col-span-4"
                  : "lg:col-span-3";

            return (
              <button
                key={asset.id}
                type="button"
                onClick={() => onSelectAsset(asset)}
                className={`group flex flex-col border border-archive-dark-rule bg-archive-dark text-left transition-colors hover:border-archive-ochre/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-archive-ochre ${spanClass}`}
              >
                <div className="flex items-center justify-between border-b border-archive-dark-rule px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-studio-muted">
                  <span>IMG_{String(idx + 1).padStart(2, "0")}</span>
                  <span className="text-archive-ochre/85">{asset.category}</span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: asset.objectPosition }}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <h3 className="text-sm font-semibold text-studio-ink">
                    {asset.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-studio-muted">
                    {asset.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
