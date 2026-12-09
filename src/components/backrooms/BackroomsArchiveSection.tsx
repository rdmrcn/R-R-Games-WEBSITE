"use client";

import React, { useState } from "react";
import { MEG_ARCHIVE_TABS } from "@/data/backrooms";

export function BackroomsArchiveSection() {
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
    <section id="archive" className="scroll-mt-56 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
        <span>TERMINAL_07.EXE &mdash; M.E.G. RESEARCH &amp; SURVIVAL ARCHIVE</span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
          <span className="retro-win-btn">×</span>
        </span>
      </div>

      <div className="bg-[#e8e2ce] p-4 text-[#171612] sm:p-6">
        {/* Full-Width Retro DOS / Classic CRT Reader (Blue Terminal Photo Removed) */}
        <div>
          <div
            role="tablist"
            aria-label="M.E.G. Archive Categories"
            className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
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
                  className={`px-3 py-2.5 text-left font-mono text-xs sm:text-[13px] font-bold uppercase leading-tight ${
                    active ? "retro-btn-primary" : "retro-btn text-[#2e2b23]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="retro-inset-dark retro-crt-scanlines mt-2.5 flex min-h-[300px] flex-col justify-between bg-[#0c2142] p-5 font-mono text-[#e4edf8] sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4c71a8]/60 pb-2.5 text-xs sm:text-[13px] uppercase tracking-[0.12em]">
                <span className="font-bold text-[#f3de8a]">
                  {currentTab.heading}
                </span>
                <span className="text-[#a8c4e8]">
                  PAGE {activeIndex + 1} / {MEG_ARCHIVE_TABS.length}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                {currentTab.entries.map((entry) => (
                  <div key={entry.title} className="space-y-2">
                    <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#f3de8a]">
                      &gt; [{entry.tag}] // {entry.title}
                    </p>
                    <p className="text-sm leading-relaxed text-[#eef4fd] sm:text-base">
                      {entry.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#4c71a8]/60 pt-3.5 text-xs sm:text-[13px] tracking-[0.1em]">
              <span className="text-[#a8c4e8]">
                - M.E.G. ARCHIVES, TERMINAL 07
                <span className="retro-blink">_</span>
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="retro-btn px-3.5 py-1.5 text-xs font-bold"
                >
                  &lt; PREV
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="retro-btn px-3.5 py-1.5 text-xs font-bold"
                >
                  NEXT &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
