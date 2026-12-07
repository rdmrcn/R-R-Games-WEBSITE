import React from "react";
import Image from "next/image";
import { LEVEL_ARCHIVE, type LevelEntry } from "@/data/backrooms";
import type { GameAsset } from "@/data/assets";

interface BackroomsLevelsSectionProps {
  onSelectAsset: (asset: GameAsset) => void;
}

export function BackroomsLevelsSection({
  onSelectAsset,
}: BackroomsLevelsSectionProps) {
  const leadLevel =
    LEVEL_ARCHIVE.find((item) => item.id === "level-370") || LEVEL_ARCHIVE[0];
  const remainingLevels = LEVEL_ARCHIVE.filter(
    (item) => item.id !== leadLevel.id
  );

  const renderPlate = (level: LevelEntry, large = false) => (
    <figure
      key={level.id}
      id={`sector-${level.id}`}
      className="scroll-mt-48 retro-photo-card group overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1e1d17] bg-[#262822] px-3.5 py-2.5 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.1em] text-[#e6dfc7] transition-colors group-hover:bg-[#102542] group-hover:text-[#f5e39d]">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-[#d4b85e]" />
          <span>
            {level.recordCode} &mdash; {level.name}
          </span>
        </span>
        <div className="flex items-center gap-3">
          <span className="border border-[#69634e] bg-[#191b16] px-2.5 py-0.5 text-xs font-semibold text-[#d9d1b6]">
            {level.category}
          </span>
          <button
            type="button"
            onClick={() => onSelectAsset(level.asset)}
            className="text-[#f5e39d] underline underline-offset-2 hover:text-white"
          >
            [ZOOM &rarr;]
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelectAsset(level.asset)}
        aria-label={`Inspect ${level.name}`}
        className="block w-full bg-[#1b1c18] p-2 text-left"
      >
        <div
          className={`relative w-full overflow-hidden border border-[#4a473a] bg-black ${
            large ? "aspect-[16/9]" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={level.asset.src}
            alt={level.asset.alt}
            fill
            sizes={
              large
                ? "(max-width: 1280px) 100vw, 1360px"
                : "(max-width: 768px) 100vw, 680px"
            }
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            style={{ objectPosition: level.asset.objectPosition }}
          />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 border border-[#f5e39d]/85 bg-[#0d1422]/90 px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#f5e39d] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            [CLICK TO ENLARGE]
          </span>
        </div>
      </button>

      <figcaption className="space-y-2.5 p-4">
        <p className="text-[15px] leading-relaxed text-[#1d1c16] sm:text-base">
          <strong className="font-mono uppercase text-[#102542]">
            {level.name}:
          </strong>{" "}
          {level.summary}
        </p>
        <p className="border-l-2 border-[#8a5b14] bg-[#e8dfbf] px-3 py-2 font-mono text-[13px] leading-relaxed text-[#4f370d]">
          <strong>FIELD NOTE:</strong> {level.observation}
        </p>
      </figcaption>
    </figure>
  );

  return (
    <section id="levels" className="scroll-mt-48 retro-window">
      <div className="retro-titlebar-dark flex items-center justify-between px-3.5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] sm:text-sm">
        <span>DATABASE // LEAKED_LEVELS.DB &mdash; SOME OF OUR LEAKED LEVELS (PREVIEW)</span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#8e8772] pb-3.5">
          <div>
            <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#8a5b14]">
              [SECTION 3.0] // DECLASSIFIED LEVEL PREVIEW &mdash; SELECTED SECTORS ONLY
            </p>
            <h2 className="mt-1 font-mono text-2xl font-bold text-[#14130f] sm:text-[1.85rem]">
              Some of Our Leaked Levels
            </h2>
            <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-[#38352b] sm:text-base">
              Below are only <strong>some of the leaked &amp; declassified levels</strong>{" "}
              we are sharing ahead of release&mdash;not the full game. Many more
              unannounced Backrooms sectors, hidden corridors, and surprises
              remain classified for players to discover.
            </p>
          </div>
          <span className="border border-[#8a5b14] bg-[#fbf5df] px-3 py-1.5 font-mono text-xs font-bold uppercase text-[#7a5010]">
            PARTIAL PREVIEW &middot; MORE CLASSIFIED
          </span>
        </div>

        {/* Classic Old-Web Horizontal Sector Index Links */}
        <div className="mt-4 retro-inset bg-[#ebe4cf] px-4 py-3 font-mono text-[13px]">
          <span className="mr-2.5 font-bold uppercase text-[#4d493c]">
            JUMP TO LEAKED SECTOR:
          </span>
          <span className="inline-flex flex-wrap gap-x-3 gap-y-1.5">
            {[leadLevel, ...remainingLevels].map((level) => (
              <a
                key={level.id}
                href={`#sector-${level.id}`}
                className="retro-link font-semibold"
              >
                [{level.recordCode.replace("REC // ", "")}: {level.name}]
              </a>
            ))}
          </span>
        </div>

        <div className="mt-5">{renderPlate(leadLevel, true)}</div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {remainingLevels.map((level) => renderPlate(level, false))}
        </div>
      </div>
    </section>
  );
}
