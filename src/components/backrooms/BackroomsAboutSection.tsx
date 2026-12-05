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
      className="border-b border-archive-rule archive-paper-texture py-20 text-archive-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Document Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-archive-ink/25 pb-4 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span className="font-semibold text-archive-olive">
            DOCUMENT 01 // MISSION OVERVIEW
          </span>
          <span className="text-archive-grey">
            M.E.G. EXPEDITION BRIEFING
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Story Copy */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-archive-ink sm:text-4xl">
              A research assignment turned fight for survival.
            </h2>

            <p className="mt-6 text-base font-medium leading-relaxed text-archive-ink sm:text-[17px]">
              {BLIT_STORY.lead}
            </p>

            <div className="mt-5 max-w-[54ch] space-y-4 text-sm leading-relaxed text-archive-ink-soft sm:text-[15px]">
              {BLIT_STORY.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Printed Briefing Stamp Ledger */}
            <dl className="mt-9 divide-y divide-archive-rule border-y border-archive-ink/20 font-mono text-xs">
              <div className="flex items-center justify-between py-3">
                <dt className="uppercase tracking-[0.14em] text-archive-grey">
                  Personnel Role
                </dt>
                <dd className="font-medium text-archive-ink">
                  M.E.G. Research Scientist
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="uppercase tracking-[0.14em] text-archive-grey">
                  Primary Directive
                </dt>
                <dd className="font-medium text-archive-olive">
                  Explore, Survive &amp; Locate an Exit
                </dd>
              </div>
            </dl>
          </div>

          {/* Unobstructed Archival Plate — Level 1 */}
          <div className="lg:col-span-7">
            <figure className="border border-archive-ink/25 bg-archive-ivory">
              <div className="flex items-center justify-between border-b border-archive-rule bg-archive-cream px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="font-medium text-archive-ink">
                  PLATE 01 // LEVEL 1
                </span>
                <button
                  type="button"
                  onClick={() => onSelectAsset(BLIT_ASSETS.level1)}
                  className="text-archive-olive hover:text-archive-ink transition-colors"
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

              <figcaption className="border-t border-archive-rule px-4 py-3 text-xs leading-relaxed text-archive-ink-soft">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-archive-olive">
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
