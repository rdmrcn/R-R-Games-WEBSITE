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
    <section id="about-game" className="scroll-mt-56 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
        <span>DOCUMENT 01 // OVERVIEW.HTM &mdash; ABOUT THE GAME &amp; STORY</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        {/* Authentic M.E.G. Classified Expedition Schematic & Briefing Plate (No Duplicate Level Photo) */}
        <div className="retro-inset-dark retro-crt-scanlines overflow-hidden bg-[#0c110d] p-4 text-[#e5e0ca] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2e382e] pb-2.5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.12em]">
            <span className="font-bold text-[#e6c96c]">
              EXPEDITION BRIEFING // FILE MEG-EXP-07 &mdash; THRESHOLD BREACH
            </span>
            <span className="border border-[#a84432] bg-[#2a120d] px-2.5 py-0.5 text-xs font-bold text-[#f29988]">
              [DECLASSIFIED SUMMARY]
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
            {/* Left: Crisp Operational Directives */}
            <div className="space-y-3.5 font-mono lg:col-span-7">
              <p className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-[#98c796]">
                &gt; MAJOR EXPLORER GROUP // INTERNAL RESEARCH DOSSIER
              </p>
              <p className="font-sans text-[15px] leading-relaxed text-[#ece6d2] sm:text-base">
                During a routine containment threshold experiment at{" "}
                <strong className="text-[#f5e39d]">Laboratory Gate 07</strong>,
                an unexpected mechanical failure sealed the return passage
                behind the assigned M.E.G. science team. Stranded inside an
                unmapped labyrinth of shifting rooms, researchers must work
                together to document anomalies, conserve scarce gear, and find a
                route back.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs uppercase sm:grid-cols-3">
                <div className="border border-[#2e382e] bg-[#111712] px-3 py-2.5">
                  <p className="text-[#96a393]">GATE STATUS</p>
                  <p className="mt-0.5 text-[13px] font-bold text-[#f08b78]">
                    SEALED / ERROR
                  </p>
                </div>
                <div className="border border-[#2e382e] bg-[#111712] px-3 py-2.5">
                  <p className="text-[#96a393]">SQUAD MODE</p>
                  <p className="mt-0.5 text-[13px] font-bold text-[#f5e39d]">
                    SOLO &amp; CO-OP
                  </p>
                </div>
                <div className="col-span-2 border border-[#2e382e] bg-[#111712] px-3 py-2.5 sm:col-span-1">
                  <p className="text-[#96a393]">RETURN ROUTE</p>
                  <p className="mt-0.5 text-[13px] font-bold text-[#98c796]">
                    UNCONFIRMED
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Original Retro CRT Floorplan / Threshold Schematic SVG */}
            <div className="lg:col-span-5">
              <div className="border border-[#2f3d30] bg-[#070b08] p-3">
                <div className="mb-2 flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-[#7ca37b]">
                  <span>FIG 01.A // GATE-07 SCHEMATIC</span>
                  <span>DIAGRAM</span>
                </div>
                <svg
                  viewBox="0 0 420 190"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Retro M.E.G. floorplan diagram showing Laboratory 07, sealed containment gate malfunction, and unknown Backrooms corridors beyond"
                  className="h-auto w-full"
                >
                  {/* Subtle Technical Grid */}
                  <defs>
                    <pattern
                      id="meg-grid"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        stroke="#19301c"
                        strokeWidth="0.8"
                      />
                    </pattern>
                  </defs>
                  <rect width="420" height="190" fill="url(#meg-grid)" />

                  {/* Lab 07 Chamber (Left) */}
                  <rect
                    x="18"
                    y="44"
                    width="102"
                    height="102"
                    stroke="#6ba86e"
                    strokeWidth="2"
                    fill="#0d1b0f"
                  />
                  <text
                    x="69"
                    y="88"
                    textAnchor="middle"
                    fill="#9fd6a1"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    LAB-07
                  </text>
                  <text
                    x="69"
                    y="105"
                    textAnchor="middle"
                    fill="#688f6a"
                    fontSize="8.5"
                    fontFamily="monospace"
                  >
                    ENTRY ZONE
                  </text>

                  {/* Containment Gate (Center Sealed Lock) */}
                  <rect
                    x="120"
                    y="66"
                    width="34"
                    height="58"
                    fill="#2b140e"
                    stroke="#e07b67"
                    strokeWidth="2"
                  />
                  <line
                    x1="137"
                    y1="66"
                    x2="137"
                    y2="124"
                    stroke="#e07b67"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <text
                    x="137"
                    y="40"
                    textAnchor="middle"
                    fill="#f08b78"
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    GATE LOCKED
                  </text>
                  <line
                    x1="137"
                    y1="46"
                    x2="137"
                    y2="64"
                    stroke="#e07b67"
                    strokeWidth="1.2"
                  />

                  {/* Unknown Backrooms Corridors (Right) */}
                  <rect
                    x="154"
                    y="24"
                    width="248"
                    height="142"
                    stroke="#d9c378"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    fill="#14130a"
                  />
                  {/* Internal Corridor Partitions */}
                  <path
                    d="M 208 24 V 110 M 208 138 V 166 M 266 56 V 166 M 328 24 V 96 M 266 96 H 366"
                    stroke="#8a7a42"
                    strokeWidth="1.6"
                  />
                  {/* Dotted Researcher Path */}
                  <path
                    d="M 92 95 H 184 V 126 H 236 V 68 H 296"
                    stroke="#f5e39d"
                    strokeWidth="1.8"
                    strokeDasharray="3 4"
                  />
                  <circle cx="298" cy="68" r="4" fill="#f5e39d" />
                  <circle
                    cx="298"
                    cy="68"
                    r="9"
                    stroke="#f5e39d"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />

                  <text
                    x="352"
                    y="148"
                    textAnchor="middle"
                    fill="#f5e39d"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    SECTORS ??
                  </text>
                  <text
                    x="278"
                    y="182"
                    textAnchor="middle"
                    fill="#8c8360"
                    fontSize="8.5"
                    fontFamily="monospace"
                  >
                    UNMAPPED EXPANSION // SIGNAL DEGRADING
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <hr className="retro-hr my-4" />

        {/* Classic Old-Web Overview Heading & Dual-Column Brief */}
        <div>
          <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
            [SECTION 1.1] // ABOUT THE GAME
          </p>
          <h2 className="mt-1 font-mono text-2xl font-bold tracking-[-0.02em] text-[#14130f] sm:text-[1.8rem]">
            Cooperative Backrooms Survival Horror
          </h2>

          <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="retro-inset p-4 text-[15px] leading-relaxed text-[#292720] sm:text-base">
              <strong className="font-semibold text-[#11110d]">
                Backrooms: Lost In Time
              </strong>{" "}
              places you and your friends inside the disorienting architecture
              of the Backrooms as members of an M.E.G. research team. Every
              level brings unfamiliar spaces, scarce supplies, and threats that
              force careful coordination.
            </div>
            <div className="retro-inset p-4 text-[15px] leading-relaxed text-[#292720] sm:text-base">
              Built around atmospheric tension, environmental puzzles, and
              shared survival, the experience emphasizes staying calm, reading
              your surroundings, and working together to uncover a route forward.
            </div>
          </div>
        </div>

        <hr className="retro-hr my-5" />

        {/* Section 1.2: Expedition Story + Level 0 Field Photo */}
        <div id="story" className="scroll-mt-56">
          <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#8a5b14]">
            [SECTION 1.2] // M.E.G. EXPEDITION BRIEFING
          </p>
          <h3 className="mt-1 font-mono text-xl font-bold text-[#14130f] sm:text-2xl">
            A Research Mission Turned Fight for Survival
          </h3>

          <div className="mt-3.5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
            <div className="space-y-3.5 text-[15px] leading-relaxed text-[#26241d] sm:text-base lg:col-span-6">
              <p className="border-l-4 border-[#18355c] bg-[#e6dfc8] px-3.5 py-2.5 font-medium text-[#12110d]">
                {BLIT_STORY.lead}
              </p>
              {BLIT_STORY.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <table className="w-full border-collapse border border-[#6e6857] font-mono text-[13px]">
                <tbody>
                  <tr className="border-b border-[#6e6857] bg-[#e5dec6]">
                    <th className="w-2/5 border-r border-[#6e6857] px-3 py-2 text-left uppercase text-[#4a463a]">
                      Assigned Role
                    </th>
                    <td className="px-3 py-2 font-semibold text-[#151410]">
                      M.E.G. Research Scientist
                    </td>
                  </tr>
                  <tr className="bg-[#f5f0e1]">
                    <th className="border-r border-[#6e6857] px-3 py-2 text-left uppercase text-[#4a463a]">
                      Primary Objective
                    </th>
                    <td className="px-3 py-2 font-semibold text-[#103673]">
                      Explore, Survive &amp; Find a Way Out
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-6">
              <figure className="retro-photo-card group overflow-hidden">
                <div className="flex items-center justify-between border-b-2 border-[#1e1d17] bg-[#262822] px-3.5 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.1em] text-[#e6dfc7] transition-colors group-hover:bg-[#102542] group-hover:text-[#f5e39d]">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-2 w-2 bg-[#d4b85e]" />
                    <span>FIELD RECORD // LEVEL 0</span>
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

                <figcaption className="px-4 py-3 font-mono text-[13px] leading-relaxed text-[#25231c]">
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
