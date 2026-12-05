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
    <section
      id="entities"
      className="border-b border-blit-rule blit-paper-grain py-20 text-blit-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 border-b border-blit-ink/25 pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-blit-amber">
              Entity Archive // Threat Observation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-blit-ink sm:text-4xl">
              Entities &amp; Unknown Threats
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-lg md:justify-self-end text-sm leading-relaxed text-blit-ink-soft">
            Recovered M.E.G. field photography confirms hostile presence inside
            active exploration corridors.
          </p>
        </div>

        <div className="mt-12 border border-blit-ink/35 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blit-ink/25 bg-blit-cream px-5 py-3 blit-caution-strip">
            <span className="border border-blit-ink/25 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blit-ink">
              {ENTITY_OBSERVATION.fileId}
            </span>
            <span className="bg-blit-ink px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-blit-yellow">
              STATUS: {ENTITY_OBSERVATION.status}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="border-b border-blit-rule p-5 sm:p-7 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-blit-grey">
                <span>
                  EVIDENCE PHOTO // {ENTITY_OBSERVATION.location.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectAsset(ENTITY_OBSERVATION.asset)}
                  className="font-semibold text-blit-blue hover:text-blit-ink transition-colors"
                >
                  [INSPECT FULL PHOTO]
                </button>
              </div>

              <button
                type="button"
                onClick={() => onSelectAsset(ENTITY_OBSERVATION.asset)}
                className="group relative block aspect-[16/10] w-full overflow-hidden border border-blit-ink/25 bg-black text-left"
              >
                <Image
                  src={ENTITY_OBSERVATION.asset.src}
                  alt={ENTITY_OBSERVATION.asset.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover object-[center_40%] transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </button>

              <p className="mt-4 text-xs leading-relaxed text-blit-ink-soft sm:text-sm">
                {ENTITY_OBSERVATION.summary}
              </p>
            </div>

            <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
              <div>
                <dl className="divide-y divide-blit-rule border-y border-blit-ink/20 font-mono text-xs">
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="uppercase tracking-[0.14em] text-blit-grey">
                      Observed Sector
                    </dt>
                    <dd className="font-semibold text-blit-ink">
                      {ENTITY_OBSERVATION.location}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="uppercase tracking-[0.14em] text-blit-grey">
                      Classification
                    </dt>
                    <dd className="font-semibold text-blit-amber">
                      Unidentified
                    </dd>
                  </div>
                </dl>

                <h3 className="mt-6 font-display text-xl font-bold text-blit-ink">
                  {ENTITY_OBSERVATION.headline}
                </h3>

                <div className="mt-5 flex gap-6 border-b border-blit-rule">
                  <button
                    type="button"
                    onClick={() => setActiveTab("advisory")}
                    className={`pb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                      activeTab === "advisory"
                        ? "border-b-2 border-blit-blue text-blit-blue"
                        : "text-blit-grey hover:text-blit-ink"
                    }`}
                  >
                    Field Advisory
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("protocol")}
                    className={`pb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                      activeTab === "protocol"
                        ? "border-b-2 border-blit-blue text-blit-blue"
                        : "text-blit-grey hover:text-blit-ink"
                    }`}
                  >
                    Survival Protocol
                  </button>
                </div>

                {activeTab === "advisory" ? (
                  <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-blit-ink-soft">
                    {ENTITY_OBSERVATION.advisories.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-mono text-xs font-semibold text-blit-amber">
                          0{idx + 1}
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-blit-ink-soft">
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

              <div className="mt-8 border-t border-blit-ink/20 pt-4 font-mono text-[11px] leading-relaxed text-blit-blue">
                ARCHIVE RECORD: {ENTITY_OBSERVATION.disclaimer}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
