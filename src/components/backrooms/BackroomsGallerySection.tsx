"use client";

import React from "react";
import Image from "next/image";
import { FolderOpen, ZoomIn } from "lucide-react";
import { BLIT_ASSETS, type GameAsset } from "@/data/assets";

interface BackroomsGallerySectionProps {
  onSelectAsset: (asset: GameAsset) => void;
  selectedAssetId?: string | null;
}

const LEVEL_DATA_ASSETS: GameAsset[] = [
  BLIT_ASSETS.levelSewers,
  BLIT_ASSETS.level1,
  BLIT_ASSETS.miseryHotel,
  BLIT_ASSETS.levelHeaven,
  BLIT_ASSETS.levelTheEnd,
];

const FEATURED_INTEL_ASSETS: GameAsset[] = [
  BLIT_ASSETS.coopFriends,
  BLIT_ASSETS.megTerminal,
];

const COOP_PORTRAIT_SHOTS: GameAsset[] = [
  BLIT_ASSETS.coopShot1Library,
  BLIT_ASSETS.coopShot2Elevator,
  BLIT_ASSETS.coopShot3Maze,
];

const COOP_WIDE_SHOTS: GameAsset[] = [
  BLIT_ASSETS.coopShot4Tunnel,
  BLIT_ASSETS.coopShot5Chase,
  BLIT_ASSETS.coopShot6Suburb,
  BLIT_ASSETS.coopShot7Bunker,
];

export function BackroomsGallerySection({
  onSelectAsset,
  selectedAssetId = null,
}: BackroomsGallerySectionProps) {
  const renderPhotoCard = (asset: GameAsset, fileCode: string) => {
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
        {/* Dark Industrial File Header Bar */}
        <div
          className={`flex items-center justify-between border-b-2 border-[#1e1d17] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
            isSelected
              ? "bg-[#102542] text-[#f5e39d]"
              : "bg-[#262822] text-[#e6dfc7] group-hover:bg-[#102542] group-hover:text-[#f5e39d]"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 bg-[#d4b85e]" />
            <span>{fileCode}</span>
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
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 520px"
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
        <div className="flex flex-1 flex-col justify-between p-3.5">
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
  };

  /**
   * Pure image-only selectable slot for Co-op Fun Intel captures (no text wall below).
   */
  const renderPureImageSlot = (
    asset: GameAsset,
    fileCode: string,
    aspectClass: string
  ) => {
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
          className={`flex items-center justify-between border-b-2 border-[#1e1d17] px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
            isSelected
              ? "bg-[#102542] text-[#f5e39d]"
              : "bg-[#262822] text-[#e6dfc7] group-hover:bg-[#102542] group-hover:text-[#f5e39d]"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 bg-[#d4b85e]" />
            <span>{fileCode}</span>
          </span>
          <span className="text-[10px] text-[#f5e39d]">[ZOOM]</span>
        </div>

        <div className="bg-[#1b1c18] p-2">
          <div
            className={`relative w-full overflow-hidden border border-[#4a473a] bg-black ${aspectClass}`}
          >
            <Image
              src={asset.src}
              alt={asset.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 460px"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              style={{ objectPosition: asset.objectPosition }}
            />
            <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 border border-[#f5e39d]/80 bg-[#0d1422]/90 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#f5e39d] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
              <ZoomIn className="h-3 w-3" />
              <span>View Full</span>
            </span>
          </div>
        </div>
      </button>
    );
  };

  const totalIntelCount =
    FEATURED_INTEL_ASSETS.length +
    COOP_PORTRAIT_SHOTS.length +
    COOP_WIDE_SHOTS.length;

  return (
    <div className="space-y-5">
      {/* SEPARATE WINDOW 1: LEVEL DATA FOLDERS */}
      <section id="gallery" className="scroll-mt-48 retro-window">
        <div className="retro-titlebar flex items-center justify-between px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
          <span className="inline-flex items-center gap-2">
            <FolderOpen className="h-3.5 w-3.5 text-[#f5e39d]" />
            <span>
              FOLDER 01 // LEVEL_DATA_FOLDERS &mdash; SECTOR CAPTURES (
              {LEVEL_DATA_ASSETS.length} FILES)
            </span>
          </span>
          <span className="flex gap-0.5" aria-hidden="true">
            <span className="retro-win-btn">_</span>
            <span className="retro-win-btn">□</span>
          </span>
        </div>

        <div className="bg-[#ece5d0] p-4 text-[#171612] sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#7e7762] pb-3.5">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#18355c]">
                [SECTION 5.1] // DECLASSIFIED LEVEL EVIDENCE
              </p>
              <h2 className="mt-0.5 font-mono text-xl font-bold text-[#14130f] sm:text-2xl">
                Level Data Folders
              </h2>
              <p className="mt-1 text-sm text-[#38352b]">
                Selected field photography recovered from leaked Backrooms
                levels. Click any folder capture to inspect full resolution.
              </p>
            </div>
            <span className="border border-[#5c5749] bg-[#dad2ba] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-[#25231c]">
              DIR: /LEVEL_DATA/ ({LEVEL_DATA_ASSETS.length} ITEMS)
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LEVEL_DATA_ASSETS.map((asset, idx) =>
              renderPhotoCard(
                asset,
                `LVL_${String(idx + 1).padStart(2, "0")}.PNG`
              )
            )}
          </div>
        </div>
      </section>

      {/* SEPARATE WINDOW 2: MORE FUN INTEL (Play Co-op + M.E.G. Archives + 7 Pure Co-op Shots) */}
      <section id="more-fun-intel" className="scroll-mt-48 retro-window">
        <div className="retro-titlebar-amber flex items-center justify-between px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
          <span className="inline-flex items-center gap-2">
            <FolderOpen className="h-3.5 w-3.5 text-[#f5e39d]" />
            <span>
              FOLDER 02 // MORE_FUN_INTEL &mdash; CO-OP SHOTS &amp; M.E.G.
              ARCHIVES ({totalIntelCount} FILES)
            </span>
          </span>
          <span className="flex gap-0.5" aria-hidden="true">
            <span className="retro-win-btn">_</span>
            <span className="retro-win-btn">□</span>
          </span>
        </div>

        <div className="bg-[#ece5d0] p-4 text-[#171612] sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#7e7762] pb-3.5">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#8a5b14]">
                [SECTION 5.2] // CO-OP GAMEPLAY PREVIEW &amp; BONUS INTEL
              </p>
              <h2 className="mt-0.5 font-mono text-xl font-bold text-[#14130f] sm:text-2xl">
                More Fun Intel
              </h2>
              <p className="mt-1 text-sm text-[#38352b]">
                See how <strong>Backrooms: Lost In Time</strong> looks in live
                co-op mode with friends, alongside recovered M.E.G. archive
                captures. Click any image to view full size.
              </p>
            </div>
            <span className="border border-[#8a5b14] bg-[#fbf5df] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-[#7a5010]">
              DIR: /MORE_FUN_INTEL/ ({totalIntelCount} ITEMS)
            </span>
          </div>

          {/* Top Featured 2-Column Intel Slots (Co-op Highlight + Terminal 07) */}
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {FEATURED_INTEL_ASSETS.map((asset, idx) =>
              renderPhotoCard(
                asset,
                `INTEL_${String(idx + 1).padStart(2, "0")}.PNG`
              )
            )}
          </div>

          <hr className="retro-hr my-6" />

          {/* Pure Image-Only Co-op Mode Captures (7 Shots: Symmetric 3-Col Portrait Row + 4-Col Wide Row) */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold uppercase tracking-[0.12em]">
            <span className="text-[#102542]">
              CO-OP MODE IN-GAME SHOTS // 7 CAPTURES
            </span>
            <span className="text-[#5c5749]">CLICK ANY SLOT TO ENLARGE</span>
          </div>

          {/* Row 1: 3 Portrait Co-op Shots (Uncropped 4:5 Framing) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {COOP_PORTRAIT_SHOTS.map((asset, idx) =>
              renderPureImageSlot(
                asset,
                `COOP_${String(idx + 1).padStart(2, "0")}.JPG`,
                "aspect-[4/5]"
              )
            )}
          </div>

          {/* Row 2: 4 Square/Landscape Co-op Shots (Uncropped 10:9 Framing) */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COOP_WIDE_SHOTS.map((asset, idx) =>
              renderPureImageSlot(
                asset,
                `COOP_${String(idx + 4).padStart(2, "0")}.JPG`,
                "aspect-[10/9]"
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
