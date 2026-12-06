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
    <section id="archive" className="scroll-mt-48 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
        <span>TERMINAL_07.EXE &mdash; M.E.G. RESEARCH &amp; SURVIVAL ARCHIVE</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
          <span className="retro-win-btn">×</span>
        </span>
      </div>

      <div className="bg-[#e8e2ce] p-4 text-[#171612] sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
          {/* Authentic In-Game CRT Monitor Capture */}
          <div className="lg:col-span-5">
            <figure className="retro-photo-card group overflow-hidden">
              <div className="flex items-center justify-between border-b-2 border-[#1e1d17] bg-[#262822] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#e6dfc7] transition-colors group-hover:bg-[#102542] group-hover:text-[#f5e39d]">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-2 w-2 bg-[#d4b85e]" />
                  <span>RECOVERED UNIT // TERM-07</span>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectAsset(BLIT_ASSETS.megTerminal)}
                  className="text-[#f5e39d] underline underline-offset-2 hover:text-white"
                >
                  [ZOOM &rarr;]
                </button>
              </div>

              <button
                type="button"
                onClick={() => onSelectAsset(BLIT_ASSETS.megTerminal)}
                className="block w-full bg-[#1b1c18] p-2 text-left"
              >
                <div className="relative aspect-[1002/870] w-full overflow-hidden border border-[#4a473a] bg-black">
                  <Image
                    src={BLIT_ASSETS.megTerminal.src}
                    alt={BLIT_ASSETS.megTerminal.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </button>

              <figcaption className="px-3.5 py-2.5 font-mono text-xs leading-relaxed text-[#25231c]">
                In-game M.E.G. Archives Terminal 07 transmission capture.
              </figcaption>
            </figure>
          </div>

          {/* Retro DOS / Classic Blue-Screen CRT Reader matching Terminal 07 */}
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="M.E.G. Archive Categories"
              className="grid grid-cols-2 gap-1 sm:grid-cols-4"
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
                    className={`px-2 py-2 text-left font-mono text-xs font-bold uppercase leading-tight ${
                      active ? "retro-btn-primary" : "retro-btn text-[#2e2b23]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="retro-inset-dark retro-crt-scanlines mt-2 flex min-h-[330px] flex-col justify-between bg-[#0c2142] p-4 font-mono text-[#e4edf8] sm:p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4c71a8]/60 pb-2 text-[10px] uppercase tracking-[0.14em]">
                  <span className="font-bold text-[#f3de8a]">
                    {currentTab.heading}
                  </span>
                  <span className="text-[#a8c4e8]">
                    PAGE {activeIndex + 1} / {MEG_ARCHIVE_TABS.length}
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  {currentTab.entries.map((entry) => (
                    <div key={entry.title} className="space-y-1.5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#f3de8a]">
                        &gt; [{entry.tag}] // {entry.title}
                      </p>
                      <p className="text-xs leading-relaxed text-[#e9f1fc] sm:text-[13px]">
                        {entry.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#4c71a8]/60 pt-3 text-[10px] tracking-[0.12em]">
                <span className="text-[#a8c4e8]">
                  - M.E.G. ARCHIVES, TERMINAL 07
                  <span className="retro-blink">_</span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="retro-btn px-2.5 py-1 text-[10px] font-bold"
                  >
                    &lt; PREV
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="retro-btn px-2.5 py-1 text-[10px] font-bold"
                  >
                    NEXT &gt;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
