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
    <section id="about-game" className="scroll-mt-44 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
        <span>DOCUMENT 01 // OVERVIEW.HTM &mdash; ABOUT THE GAME &amp; STORY</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-3.5 text-[#171612] sm:p-5">
        {/* Lead Featured Capture inside Classic Archival Photo Frame */}
        <figure className="retro-inset p-2 bg-[#e8e1cc]">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#8e8772] pb-1 font-mono text-[10px] uppercase tracking-[0.12em]">
            <span className="font-bold text-[#102542]">
              FIG 01.A // IN-GAME CAPTURE: LEVEL SEWERS (1389&times;765 PNG)
            </span>
            <button
              type="button"
              onClick={() => onSelectAsset(BLIT_ASSETS.levelSewers)}
              className="retro-link font-bold"
            >
              [ENLARGE FULL IMAGE]
            </button>
          </div>
          <button
            type="button"
            onClick={() => onSelectAsset(BLIT_ASSETS.levelSewers)}
            aria-label="Inspect full screenshot of Level Sewers"
            className="group relative block aspect-[16/9] w-full overflow-hidden border border-[#2a2820] bg-black text-left"
          >
            <Image
              src={BLIT_ASSETS.levelSewers.src}
              alt={BLIT_ASSETS.levelSewers.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 780px"
              className="object-cover object-[center_42%]"
            />
          </button>
          <figcaption className="mt-1.5 font-mono text-[10px] leading-relaxed text-[#434036]">
            CAPTION: {BLIT_ASSETS.levelSewers.caption}
          </figcaption>
        </figure>

        <hr className="retro-hr my-4" />

        {/* Classic Old-Web Overview Heading & Dual-Column Brief */}
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
            [SECTION 1.1] // ABOUT THE GAME
          </p>
          <h2 className="mt-1 font-mono text-xl font-bold tracking-[-0.02em] text-[#14130f] sm:text-2xl">
            Cooperative Backrooms Survival Horror
          </h2>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="retro-inset p-3 text-sm leading-relaxed text-[#292720]">
              <strong className="font-semibold text-[#11110d]">
                Backrooms: Lost In Time
              </strong>{" "}
              places you and your friends inside the disorienting architecture
              of the Backrooms as members of an M.E.G. research team. Every
              level brings unfamiliar spaces, scarce supplies, and threats that
              force careful coordination.
            </div>
            <div className="retro-inset p-3 text-sm leading-relaxed text-[#292720]">
              Built around atmospheric tension, environmental puzzles, and
              shared survival, the experience emphasizes staying calm, reading
              your surroundings, and working together to uncover a route forward.
            </div>
          </div>
        </div>

        <hr className="retro-hr my-5" />

        {/* Section 1.2: Expedition Story + Level 1 Field Photo */}
        <div id="story" className="scroll-mt-44">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a5b14]">
            [SECTION 1.2] // M.E.G. EXPEDITION BRIEFING
          </p>
          <h3 className="mt-1 font-mono text-lg font-bold text-[#14130f] sm:text-xl">
            A Research Mission Turned Fight for Survival
          </h3>

          <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
            <div className="space-y-3 text-sm leading-relaxed text-[#26241d] lg:col-span-6">
              <p className="border-l-4 border-[#18355c] bg-[#e6dfc8] px-3 py-2 font-medium text-[#12110d]">
                {BLIT_STORY.lead}
              </p>
              {BLIT_STORY.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <table className="w-full border-collapse border border-[#6e6857] font-mono text-[11px]">
                <tbody>
                  <tr className="border-b border-[#6e6857] bg-[#e5dec6]">
                    <th className="w-2/5 border-r border-[#6e6857] px-2.5 py-1.5 text-left uppercase text-[#4a463a]">
                      Assigned Role
                    </th>
                    <td className="px-2.5 py-1.5 font-semibold text-[#151410]">
                      M.E.G. Research Scientist
                    </td>
                  </tr>
                  <tr className="bg-[#f5f0e1]">
                    <th className="border-r border-[#6e6857] px-2.5 py-1.5 text-left uppercase text-[#4a463a]">
                      Primary Objective
                    </th>
                    <td className="px-2.5 py-1.5 font-semibold text-[#103673]">
                      Explore, Survive &amp; Find a Way Out
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-6">
              <figure className="retro-inset bg-[#e8e1cc] p-2">
                <div className="mb-1.5 flex items-center justify-between border-b border-[#8e8772] pb-1 font-mono text-[10px] uppercase tracking-[0.1em]">
                  <span className="font-bold text-[#102542]">
                    FIELD RECORD // LEVEL 1
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectAsset(BLIT_ASSETS.level1)}
                    className="retro-link font-bold"
                  >
                    [ZOOM]
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectAsset(BLIT_ASSETS.level1)}
                  className="relative block aspect-[16/10] w-full overflow-hidden border border-[#2a2820] bg-black text-left"
                >
                  <Image
                    src={BLIT_ASSETS.level1.src}
                    alt={BLIT_ASSETS.level1.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover"
                  />
                </button>

                <figcaption className="mt-1.5 font-mono text-[10px] leading-relaxed text-[#434036]">
                  <strong>OBSERVATION NOTE:</strong> {BLIT_ASSETS.level1.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
