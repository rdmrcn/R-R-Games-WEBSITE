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
      className="border-b border-blit-dark-rule bg-blit-charcoal py-20 text-blit-ivory sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-blit-dark-rule pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blit-yellow">
              Media Gallery
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-blit-ivory sm:text-4xl">
              Screenshots &amp; Field Captures
            </h2>
          </div>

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
                      ? "border-b-2 border-blit-yellow text-blit-yellow"
                      : "text-corp-muted hover:text-blit-ivory"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2+3+2 Contact Sheet Grid */}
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
                className={`group flex flex-col border border-blit-dark-rule bg-blit-black text-left transition-colors hover:border-blit-yellow/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blit-yellow ${spanClass}`}
              >
                <div className="flex items-center justify-between border-b border-blit-dark-rule px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-blit-grey">
                  <span>IMG_{String(idx + 1).padStart(2, "0")}</span>
                  <span className="text-blit-yellow/90">{asset.category}</span>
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
                  <h3 className="font-display text-sm font-semibold text-blit-ivory">
                    {asset.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-corp-muted">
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
