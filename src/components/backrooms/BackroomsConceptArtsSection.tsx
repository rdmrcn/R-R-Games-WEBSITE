"use client";

import React from "react";
import Image from "next/image";
import { Palette, ZoomIn } from "lucide-react";
import { CONCEPT_ART_ASSETS, type GameAsset } from "@/data/assets";

interface BackroomsConceptArtsSectionProps {
  onSelectAsset: (asset: GameAsset) => void;
  selectedAssetId?: string | null;
}

export function BackroomsConceptArtsSection({
  onSelectAsset,
  selectedAssetId = null,
}: BackroomsConceptArtsSectionProps) {
  return (
    <section id="concept-arts" className="scroll-mt-48 retro-window">
      <div className="retro-titlebar-dark flex items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
        <span className="inline-flex items-center gap-2 truncate">
          <Palette className="h-4 w-4 shrink-0 text-[#f5e39d]" />
          <span className="truncate">
            GALLERY // CONCEPT_ARTS &mdash; OFFICIAL ILLUSTRATIONS (
            {CONCEPT_ART_ASSETS.length} FILES)
          </span>
        </span>
        <span className="flex shrink-0 gap-1" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#ece5d0] p-4 text-[#171612] sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#7e7762] pb-4">
          <div>
            <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
              [SECTION 11.0] // OFFICIAL ART DIRECTION &amp; WORLD CONCEPT PLATES
            </p>
            <h2 className="mt-1 font-mono text-2xl font-bold text-[#14130f] sm:text-[1.85rem]">
              Concept Arts
            </h2>
            <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-[#353229] sm:text-base">
              High-resolution original concept illustrations created for{" "}
              <strong className="text-[#14130f]">Backrooms: Lost In Time</strong>
              &mdash;featuring our key art, M.E.G. hazmat expedition squad,
              level environments, and deep-sector threats. Click any artwork to
              inspect full size.
            </p>
          </div>
          <span className="border border-[#18355c] bg-[#e3ebf7] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#102542]">
            DIR: /CONCEPT_ARTS/ ({CONCEPT_ART_ASSETS.length} ARTWORKS)
          </span>
        </div>

        {/* 8 High-Resolution Widescreen Concept Art Slots (2x4 on desktop for gallery-scale detail) */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CONCEPT_ART_ASSETS.map((asset, idx) => {
            const fileCode = `ART_${String(idx + 1).padStart(2, "0")}.JPG`;
            const isSelected = selectedAssetId === asset.id;

            return (
              <button
                key={asset.id}
                type="button"
                onClick={() => onSelectAsset(asset)}
                aria-label={`Inspect ${fileCode} — ${asset.title}`}
                className={`retro-photo-card group flex flex-col overflow-hidden text-left ${
                  isSelected ? "retro-photo-card-selected" : ""
                }`}
              >
                <div
                  className={`flex items-center justify-between border-b-2 border-[#1e1d17] px-3.5 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.08em] transition-colors ${
                    isSelected
                      ? "bg-[#102542] text-[#f5e39d]"
                      : "bg-[#262822] text-[#e6dfc7] group-hover:bg-[#102542] group-hover:text-[#f5e39d]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-2 w-2 bg-[#d4b85e]" />
                    <span>{fileCode}</span>
                  </span>
                  <span className="text-xs opacity-90">
                    {asset.width}&times;{asset.height}
                  </span>
                </div>

                <div className="bg-[#1b1c18] p-2">
                  <div className="relative aspect-video w-full overflow-hidden border border-[#4a473a] bg-black">
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 720px"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      style={{ objectPosition: asset.objectPosition }}
                    />
                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 border border-[#f5e39d]/85 bg-[#0d1422]/90 px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#f5e39d] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>View Full Art</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="font-mono text-base font-bold text-[#102542] underline decoration-[#102542]/50 underline-offset-2 transition-colors group-hover:text-[#7c2511] group-hover:decoration-[#7c2511]">
                      {asset.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#29261e] sm:text-[15px]">
                      {asset.caption}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-[#8a826a] pt-2.5 font-mono text-xs font-bold uppercase tracking-[0.08em]">
                    <span className="text-[#433e32]">DIR: /CONCEPT_ARTS</span>
                    <span className="bg-[#262822] px-2.5 py-1 text-[#f3de8a] transition-colors group-hover:bg-[#102542] group-hover:text-white">
                      [INSPECT &rarr;]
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
