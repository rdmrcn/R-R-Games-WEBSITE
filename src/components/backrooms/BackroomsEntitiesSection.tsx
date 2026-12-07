"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ENTITY_OBSERVATION } from "@/data/backrooms";
import type { GameAsset } from "@/data/assets";

interface BackroomsEntitiesSectionProps {
  onSelectAsset: (asset: GameAsset) => void;
}

type ReportTab = "advisory" | "protocol";

export function BackroomsEntitiesSection({
  onSelectAsset,
}: BackroomsEntitiesSectionProps) {
  const [activeTab, setActiveTab] = useState<ReportTab>("advisory");

  return (
    <section id="entities" className="scroll-mt-48 retro-window">
      <div className="retro-titlebar-amber flex items-center justify-between px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
        <span>
          INCIDENT REPORT // {ENTITY_OBSERVATION.fileId} &mdash; ENTITIES
        </span>
        <span className="bg-[#1b1407] px-2.5 py-0.5 text-xs text-[#f4d36c]">
          STATUS: ACTIVE THREAT
        </span>
      </div>

      {/* Caution Hazard Strip */}
      <div className="retro-hazard-bar h-2 w-full border-b border-[#252116]" />

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8e8772] pb-3">
          <div>
            <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#8f2d14]">
              [SECTION 4.0] // THREAT OBSERVATION
            </p>
            <h2 className="mt-1 font-mono text-2xl font-bold text-[#14130f] sm:text-[1.8rem]">
              Entities &amp; Unknown Threats
            </h2>
          </div>
          <span className="border border-[#7b2914] bg-[#f7e3db] px-2.5 py-1 font-mono text-xs font-bold uppercase text-[#7b2914]">
            {ENTITY_OBSERVATION.status}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Evidence Photograph */}
          <div className="lg:col-span-7">
            <figure className="retro-photo-card group overflow-hidden">
              <div className="flex items-center justify-between border-b-2 border-[#1e1d17] bg-[#2a1a16] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#f4d8cb] transition-colors group-hover:bg-[#102542] group-hover:text-[#f5e39d]">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-2 w-2 bg-[#e07b67]" />
                  <span>
                    EVIDENCE PHOTO // {ENTITY_OBSERVATION.location.toUpperCase()}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectAsset(ENTITY_OBSERVATION.asset)}
                  className="text-[#f5e39d] underline underline-offset-2 hover:text-white"
                >
                  [INSPECT FULL PHOTO &rarr;]
                </button>
              </div>

              <button
                type="button"
                onClick={() => onSelectAsset(ENTITY_OBSERVATION.asset)}
                className="block w-full bg-[#1b1c18] p-2 text-left"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#4a473a] bg-black">
                  <Image
                    src={ENTITY_OBSERVATION.asset.src}
                    alt={ENTITY_OBSERVATION.asset.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 840px"
                    className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </button>

              <figcaption className="p-4 text-[15px] leading-relaxed text-[#1d1c16] sm:text-base">
                {ENTITY_OBSERVATION.summary}
              </figcaption>
            </figure>
          </div>

          {/* Right Dossier File with Classic Folder Tabs */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div>
              <table className="w-full border-collapse border border-[#6e6857] font-mono text-[13px]">
                <tbody>
                  <tr className="border-b border-[#6e6857] bg-[#e5dec6]">
                    <th className="border-r border-[#6e6857] px-3 py-2 text-left uppercase text-[#4a463a]">
                      Sector
                    </th>
                    <td className="px-3 py-2 font-bold text-[#151410]">
                      {ENTITY_OBSERVATION.location}
                    </td>
                  </tr>
                  <tr className="bg-[#f6f2e4]">
                    <th className="border-r border-[#6e6857] px-3 py-2 text-left uppercase text-[#4a463a]">
                      Class
                    </th>
                    <td className="px-3 py-2 font-bold text-[#8a5b14]">
                      Unidentified Hostile
                    </td>
                  </tr>
                </tbody>
              </table>

              <h3 className="mt-4 font-mono text-lg font-bold text-[#14130f]">
                {ENTITY_OBSERVATION.headline}
              </h3>

              {/* Classic Beveled Folder Tabs */}
              <div className="mt-3 flex gap-1.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em]">
                <button
                  type="button"
                  onClick={() => setActiveTab("advisory")}
                  className={`px-3.5 py-2 ${
                    activeTab === "advisory"
                      ? "retro-btn-primary"
                      : "retro-btn text-[#333027]"
                  }`}
                >
                  Field Advisory
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("protocol")}
                  className={`px-3.5 py-2 ${
                    activeTab === "protocol"
                      ? "retro-btn-primary"
                      : "retro-btn text-[#333027]"
                  }`}
                >
                  Survival Protocol
                </button>
              </div>

              <div className="retro-inset mt-2.5 p-4 text-sm leading-relaxed text-[#25231c] sm:text-[15px]">
                {activeTab === "advisory" ? (
                  <ul className="space-y-3">
                    {ENTITY_OBSERVATION.advisories.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono font-bold text-[#8a5b14]">
                          [0{idx + 1}]
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="space-y-3">
                    <p>
                      When moving through unfamiliar corridors, keep teammates
                      within earshot and establish a clear fallback route before
                      investigating dark hallways.
                    </p>
                    <p>
                      Do not assume distant stillness guarantees safety. Manage
                      light sources carefully and stay alert for sudden movement
                      ahead or behind your research team.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="border border-[#6e6857] bg-[#e5dec6] px-3 py-2.5 font-mono text-xs leading-relaxed text-[#18355c]">
              <strong>ARCHIVE RECORD:</strong> {ENTITY_OBSERVATION.disclaimer}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
