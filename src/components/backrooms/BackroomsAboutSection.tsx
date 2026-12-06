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
    <section id="about-game" className="scroll-mt-48 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
        <span>DOCUMENT 01 // OVERVIEW.HTM &mdash; ABOUT THE GAME &amp; STORY</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        {/* Lead Featured Capture inside Darker Selectable Archival Photo Frame */}
        <figure className="retro-photo-card group overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1e1d17] bg-[#262822] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#e6dfc7] transition-colors group-hover:bg-[#102542] group-hover:text-[#f5e39d]">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 bg-[#d4b85e]" />
              <span>FIG 01.A // IN-GAME CAPTURE: LEVEL SEWERS (1389&times;765 PNG)</span>
            </span>
            <button
              type="button"
              onClick={() => onSelectAsset(BLIT_ASSETS.levelSewers)}
              className="text-[#f5e39d] underline underline-offset-2 hover:text-white"
            >
              [ENLARGE FULL IMAGE &rarr;]
            </button>
          </div>
          <button
            type="button"
            onClick={() => onSelectAsset(BLIT_ASSETS.levelSewers)}
            aria-label="Inspect full screenshot of Level Sewers"
            className="block w-full bg-[#1b1c18] p-2 text-left"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#4a473a] bg-black">
              <Image
                src={BLIT_ASSETS.levelSewers.src}
                alt={BLIT_ASSETS.levelSewers.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1280px"
                className="object-cover object-[center_42%] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 border border-[#f5e39d]/80 bg-[#0d1422]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#f5e39d] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                [CLICK TO ENLARGE]
              </span>
            </div>
          </button>
          <figcaption className="px-3.5 py-2.5 font-mono text-xs leading-relaxed text-[#25231c]">
            <strong>CAPTION:</strong> {BLIT_ASSETS.levelSewers.caption}
          </figcaption>
        </figure>

        <hr className="retro-hr my-4" />

        {/* Classic Old-Web Overview Heading & Dual-Column Brief */}
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#18355c]">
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
        <div id="story" className="scroll-mt-48">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#8a5b14]">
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
              <figure className="retro-photo-card group overflow-hidden">
                <div className="flex items-center justify-between border-b-2 border-[#1e1d17] bg-[#262822] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#e6dfc7] transition-colors group-hover:bg-[#102542] group-hover:text-[#f5e39d]">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-2 w-2 bg-[#d4b85e]" />
                    <span>FIELD RECORD // LEVEL 1</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectAsset(BLIT_ASSETS.level1)}
                    className="text-[#f5e39d] underline underline-offset-2 hover:text-white"
                  >
                    [ZOOM &rarr;]
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectAsset(BLIT_ASSETS.level1)}
                  className="block w-full bg-[#1b1c18] p-2 text-left"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#4a473a] bg-black">
                    <Image
                      src={BLIT_ASSETS.level1.src}
                      alt={BLIT_ASSETS.level1.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <figcaption className="px-3.5 py-2.5 font-mono text-xs leading-relaxed text-[#25231c]">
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
