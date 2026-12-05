import React from "react";
import Image from "next/image";
import { BLIT_ASSETS, type GameAsset } from "@/data/assets";
import { BLIT_STORY } from "@/data/backrooms";

interface BackroomsAboutSectionProps {
  onSelectAsset: (asset: GameAsset) => void;
}

export function BackroomsAboutSection({
  onSelectAsset,
}: BackroomsAboutSectionProps) {
  return (
    <section
      id="about-game"
      className="border-b border-blit-rule blit-paper-grain py-20 text-blit-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* About the Game Overview Bar */}
        <div className="grid grid-cols-1 gap-8 border-b border-blit-ink/20 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blit-blue">
              About the Game
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-blit-ink sm:text-4xl">
              Cooperative Backrooms Survival Horror
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <p className="text-sm leading-relaxed text-blit-ink-soft sm:text-[15px]">
              <strong className="font-semibold text-blit-ink">
                Backrooms: Lost In Time
              </strong>{" "}
              places you and your friends inside the disorienting architecture
              of the Backrooms as members of an M.E.G. research team. Every
              level brings unfamiliar spaces, scarce supplies, and threats that
              force careful coordination.
            </p>
            <p className="text-sm leading-relaxed text-blit-ink-soft sm:text-[15px]">
              Built around atmospheric tension, environmental puzzles, and
              shared survival, the experience emphasizes staying calm, reading
              your surroundings, and working together to uncover a route forward.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div
          id="story"
          className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blit-amber">
              The Story // M.E.G. Expedition Briefing
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold leading-[1.12] tracking-[-0.02em] text-blit-ink sm:text-3xl">
              A Research Mission Turned Fight for Survival
            </h3>

            <p className="mt-5 text-base font-medium leading-relaxed text-blit-ink">
              {BLIT_STORY.lead}
            </p>

            <div className="mt-4 max-w-[54ch] space-y-4 text-sm leading-relaxed text-blit-ink-soft sm:text-[15px]">
              {BLIT_STORY.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 divide-y divide-blit-rule border-y border-blit-ink/20 font-mono text-xs">
              <div className="flex items-center justify-between py-3">
                <dt className="uppercase tracking-[0.14em] text-blit-grey">
                  Assigned Role
                </dt>
                <dd className="font-medium text-blit-ink">
                  M.E.G. Research Scientist
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="uppercase tracking-[0.14em] text-blit-grey">
                  Objective
                </dt>
                <dd className="font-medium text-blit-blue">
                  Explore, Survive &amp; Find a Way Out
                </dd>
              </div>
            </dl>
          </div>

          {/* Unobstructed Level 1 Photographic Plate */}
          <div className="lg:col-span-7">
            <figure className="border border-blit-ink/25 bg-white">
              <div className="flex items-center justify-between border-b border-blit-rule bg-blit-blue-soft px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-blit-blue">
                  FIELD RECORD // LEVEL 1
                </span>
                <button
                  type="button"
                  onClick={() => onSelectAsset(BLIT_ASSETS.level1)}
                  className="text-blit-ink hover:text-blit-blue transition-colors"
                >
                  [ZOOM]
                </button>
              </div>

              <button
                type="button"
                onClick={() => onSelectAsset(BLIT_ASSETS.level1)}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-black text-left"
              >
                <Image
                  src={BLIT_ASSETS.level1.src}
                  alt={BLIT_ASSETS.level1.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>

              <figcaption className="border-t border-blit-rule px-4 py-3 text-xs leading-relaxed text-blit-ink-soft">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-blit-blue">
                  Observation Note &mdash;
                </span>{" "}
                {BLIT_ASSETS.level1.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
