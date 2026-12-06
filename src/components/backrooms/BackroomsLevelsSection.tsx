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
    LEVEL_ARCHIVE.find((item) => item.id === "level-heaven") || LEVEL_ARCHIVE[0];
  const remainingLevels = LEVEL_ARCHIVE.filter(
    (item) => item.id !== leadLevel.id
  );

  const renderPlate = (level: LevelEntry, large = false) => (
    <figure
      key={level.id}
      id={`sector-${level.id}`}
      className="scroll-mt-44 retro-inset bg-[#e7e0cb] p-2"
    >
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#8e8772] pb-1 font-mono text-[10px] uppercase tracking-[0.1em]">
        <span className="font-bold text-[#102542]">
          {level.recordCode} &mdash; {level.name}
        </span>
        <div className="flex items-center gap-2.5">
          <span className="bg-[#cfc7ae] px-1.5 py-0.5 text-[9px] font-semibold text-[#333027]">
            {level.category}
          </span>
          <button
            type="button"
            onClick={() => onSelectAsset(level.asset)}
            className="retro-link font-bold"
          >
            [ZOOM]
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelectAsset(level.asset)}
        aria-label={`Inspect ${level.name}`}
        className={`relative block w-full overflow-hidden border border-[#25231c] bg-black text-left ${
          large ? "aspect-[16/9]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={level.asset.src}
          alt={level.asset.alt}
          fill
          sizes={
            large
              ? "(max-width: 1024px) 100vw, 780px"
              : "(max-width: 768px) 100vw, 390px"
          }
          className="object-cover"
          style={{ objectPosition: level.asset.objectPosition }}
        />
      </button>

      <figcaption className="mt-2 space-y-1.5">
        <p className="text-xs leading-relaxed text-[#25231c] sm:text-[13px]">
          <strong className="font-mono uppercase text-[#14130f]">
            {level.name}:
          </strong>{" "}
          {level.summary}
        </p>
        <p className="border-l-2 border-[#9a6b1d] bg-[#f4eedc] px-2 py-1 font-mono text-[10px] leading-relaxed text-[#5c4110]">
          <strong>FIELD NOTE:</strong> {level.observation}
        </p>
      </figcaption>
    </figure>
  );

  return (
    <section id="levels" className="scroll-mt-44 retro-window">
      <div className="retro-titlebar-dark flex items-center justify-between px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
        <span>DATABASE // LEVELS.DB &mdash; CONFIRMED ENVIRONMENTS (5)</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-3.5 text-[#171612] sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8e8772] pb-2.5">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a5b14]">
              [SECTION 3.0] // LEVEL EXPLORATION
            </p>
            <h2 className="mt-0.5 font-mono text-xl font-bold text-[#14130f] sm:text-2xl">
              Confirmed Backrooms Sectors
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase text-[#544f42]">
            CLICK ANY RECORD TO INSPECT
          </span>
        </div>

        {/* Classic Old-Web Horizontal Sector Index Links */}
        <div className="mt-3 retro-inset bg-[#ebe4cf] px-3 py-2 font-mono text-[11px]">
          <span className="mr-2 font-bold uppercase text-[#4d493c]">
            JUMP TO RECORD:
          </span>
          <span className="inline-flex flex-wrap gap-x-2.5 gap-y-1">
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

        <div className="mt-4">{renderPlate(leadLevel, true)}</div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {remainingLevels.map((level) => renderPlate(level, false))}
        </div>
      </div>
    </section>
  );
}
