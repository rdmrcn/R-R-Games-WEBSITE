"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BLIT_ASSETS, type GameAsset } from "@/data/assets";
import { MEG_ARCHIVE_TABS } from "@/data/backrooms";

interface BackroomsArchiveSectionProps {
  onSelectAsset: (asset: GameAsset) => void;
}

export function BackroomsArchiveSection({
  onSelectAsset,
}: BackroomsArchiveSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTab = MEG_ARCHIVE_TABS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + MEG_ARCHIVE_TABS.length) % MEG_ARCHIVE_TABS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % MEG_ARCHIVE_TABS.length);
  };

  return (
    <section
      id="archive"
      className="border-b border-blit-rule bg-blit-cream py-20 text-blit-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 border-b border-blit-ink/25 pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-blit-blue">
              M.E.G. Research Section // Terminal 07
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-blit-ink sm:text-4xl">
              Research &amp; Survival Archive
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-lg md:justify-self-end text-sm leading-relaxed text-blit-ink-soft">
            Recovered terminal transmissions, environmental records, and field
            survival directives logged by M.E.G. personnel.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Authentic In-Game CRT Monitor Capture */}
          <div className="lg:col-span-5">
            <figure className="border border-blit-ink/30 bg-white">
              <div className="flex items-center justify-between border-b border-blit-rule bg-blit-blue-soft px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-blit-blue">
                  RECOVERED UNIT // TERMINAL 07
                </span>
                <button
                  type="button"
                  onClick={() => onSelectAsset(BLIT_ASSETS.megTerminal)}
                  className="text-blit-ink hover:text-blit-blue transition-colors"
                >
                  [ZOOM]
                </button>
              </div>

              <button
                type="button"
                onClick={() => onSelectAsset(BLIT_ASSETS.megTerminal)}
                className="group relative block aspect-[1002/870] w-full overflow-hidden bg-blit-black text-left"
              >
                <Image
                  src={BLIT_ASSETS.megTerminal.src}
                  alt={BLIT_ASSETS.megTerminal.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>

              <figcaption className="border-t border-blit-rule px-4 py-3 font-mono text-[11px] leading-relaxed text-blit-ink-soft">
                In-game M.E.G. Archives Terminal 07 transmission capture.
              </figcaption>
            </figure>
          </div>

          {/* Muted Blue & Charcoal Archival Computer Reader */}
          <div className="lg:col-span-7">
            <div className="border border-blit-ink/35 bg-blit-black text-blit-ivory">
              <div
                role="tablist"
                aria-label="M.E.G. Archive Categories"
                className="grid grid-cols-2 border-b border-blit-dark-rule sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-blit-dark-rule"
              >
                {MEG_ARCHIVE_TABS.map((tab, index) => {
                  const active = index === activeIndex;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIndex(index)}
                      className={`flex min-h-[48px] items-center px-3 py-2.5 text-left font-mono text-[10px] font-medium uppercase leading-snug tracking-[0.1em] transition-colors ${
                        active
                          ? "bg-blit-blue text-white font-semibold"
                          : "bg-blit-charcoal text-corp-muted hover:text-blit-ivory"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[360px] p-6 font-mono sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blit-dark-rule pb-3 text-[11px] uppercase tracking-[0.14em] text-corp-muted">
                    <span className="text-blit-yellow">
                      {currentTab.heading}
                    </span>
                    <span>
                      PAGE {activeIndex + 1} OF {MEG_ARCHIVE_TABS.length}
                    </span>
                  </div>

                  <div className="mt-7 space-y-7">
                    {currentTab.entries.map((entry) => (
                      <div key={entry.title} className="space-y-2">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-blit-yellow">
                          [{entry.tag}] // {entry.title}
                        </p>
                        <p className="text-xs leading-relaxed text-blit-ivory/90 sm:text-sm">
                          {entry.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-blit-dark-rule pt-4 text-[11px] tracking-[0.14em]">
                  <span className="text-corp-muted">
                    - M.E.G. ARCHIVES, TERMINAL 07_
                  </span>
                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="text-blit-ivory hover:text-blit-yellow transition-colors"
                    >
                      [&lt;] PREV
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="text-blit-ivory hover:text-blit-yellow transition-colors"
                    >
                      NEXT [&gt;]
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
