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
      className="scroll-mt-32 border border-blit-dark-rule bg-blit-charcoal"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blit-dark-rule px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-blit-yellow">{level.recordCode}</span>
        <div className="flex items-center gap-4">
          <span className="text-blit-grey">{level.category}</span>
          <button
            type="button"
            onClick={() => onSelectAsset(level.asset)}
            className="text-blit-ivory hover:text-blit-yellow transition-colors"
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

      <figcaption className="grid grid-cols-1 gap-3 border-t border-blit-dark-rule px-5 py-5 sm:grid-cols-12 sm:items-baseline">
        <div className={large ? "sm:col-span-4" : "sm:col-span-12"}>
          <h3 className="font-display text-xl font-bold text-blit-ivory">
            {level.name}
          </h3>
        </div>
        <div className={large ? "sm:col-span-8" : "sm:col-span-12"}>
          <p className="text-sm leading-relaxed text-corp-muted">
            {level.summary}
          </p>
          <p className="mt-2.5 font-mono text-[11px] text-blit-yellow/90">
            FIELD NOTE: {level.observation}
          </p>
        </div>
      </figcaption>
    </figure>
  );

  return (
    <section
      id="levels"
      className="border-b border-blit-dark-rule bg-blit-black py-20 text-blit-ivory sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 border-b border-blit-dark-rule pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blit-yellow">
              Level Exploration
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-blit-ivory sm:text-4xl">
              Confirmed Environments
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-lg md:justify-self-end text-sm leading-relaxed text-corp-muted">
            Five confirmed in-game levels documented during M.E.G. exploration.
            Each environment shifts architecture, sightlines, and survival
            pressure.
          </p>
        </div>

        {/* Interactive Confirmed Sector Index Strip */}
        <div className="mt-8 flex flex-wrap gap-2">
          {[leadLevel, ...remainingLevels].map((level) => (
            <a
              key={level.id}
              href={`#sector-${level.id}`}
              className="inline-flex items-center gap-2 border border-blit-dark-rule bg-blit-charcoal px-3 py-1.5 font-mono text-[11px] text-corp-muted transition-colors hover:border-blit-yellow hover:text-blit-yellow"
            >
              <span className="text-blit-yellow/80">
                {level.recordCode.replace("REC // ", "")}
              </span>
              <span>{level.name}</span>
            </a>
          ))}
        </div>

        <div className="mt-8">{renderPlate(leadLevel, true)}</div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {remainingLevels.map((level) => renderPlate(level, false))}
        </div>
      </div>
    </section>
  );
}
