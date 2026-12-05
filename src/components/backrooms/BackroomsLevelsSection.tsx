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
  // Sequence: Panoramic lead (Level Heaven) followed by curated diptych pairs
  const leadLevel =
    LEVEL_ARCHIVE.find((item) => item.id === "level-heaven") || LEVEL_ARCHIVE[0];
  const remainingLevels = LEVEL_ARCHIVE.filter(
    (item) => item.id !== leadLevel.id
  );

  const renderPlate = (level: LevelEntry, large = false) => (
    <figure
      key={level.id}
      className="border border-archive-dark-rule bg-archive-dark-panel"
    >
      {/* Slim Archival Header Above Image (100% Unobstructed Screenshot) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-archive-dark-rule px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
        <span className="text-archive-ochre">{level.recordCode}</span>
        <div className="flex items-center gap-4">
          <span className="text-studio-muted">{level.category}</span>
          <button
            type="button"
            onClick={() => onSelectAsset(level.asset)}
            className="text-studio-ink hover:text-archive-ochre transition-colors"
          >
            [ZOOM]
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelectAsset(level.asset)}
        aria-label={`Inspect ${level.name}`}
        className={`group relative block w-full overflow-hidden bg-black text-left ${
          large ? "aspect-[16/9] sm:aspect-[21/10]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={level.asset.src}
          alt={level.asset.alt}
          fill
          sizes={
            large
              ? "(max-width: 1380px) 100vw, 1320px"
              : "(max-width: 768px) 100vw, 50vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          style={{ objectPosition: level.asset.objectPosition }}
        />
      </button>

      <figcaption className="grid grid-cols-1 gap-3 border-t border-archive-dark-rule px-5 py-5 sm:grid-cols-12 sm:items-baseline">
        <div className={large ? "sm:col-span-4" : "sm:col-span-12"}>
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-studio-ink">
            {level.name}
          </h3>
        </div>
        <div className={large ? "sm:col-span-8" : "sm:col-span-12"}>
          <p className="text-sm leading-relaxed text-studio-muted">
            {level.summary}
          </p>
          <p className="mt-2.5 font-mono text-[11px] text-archive-ochre/90">
            FIELD NOTE: {level.observation}
          </p>
        </div>
      </figcaption>
    </figure>
  );

  return (
    <section
      id="levels"
      className="border-b border-archive-dark-rule bg-archive-dark py-20 text-studio-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-archive-dark-rule pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-archive-ochre">
              DOCUMENT 03 // ENVIRONMENTAL EXPLORATION ARCHIVE
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-studio-ink sm:text-4xl">
              Confirmed Levels
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-lg md:justify-self-end text-sm leading-relaxed text-studio-muted">
            Five distinct in-game environments documented during M.E.G.
            expeditions. Every level shifts architecture, visibility, and risk.
          </p>
        </div>

        {/* Panoramic Lead Plate */}
        <div className="mt-12">{renderPlate(leadLevel, true)}</div>

        {/* Curated 2-Column Photographic Diptychs */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {remainingLevels.map((level) => renderPlate(level, false))}
        </div>
      </div>
    </section>
  );
}
