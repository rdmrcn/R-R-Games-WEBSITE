"use client";

import React from "react";
import Link from "next/link";

const NAV_LINKS = [
  { id: "about-game", label: "OVERVIEW", href: "#about-game" },
  { id: "story", label: "STORY", href: "#story" },
  { id: "features", label: "GAMEPLAY", href: "#features" },
  { id: "levels", label: "LEVELS", href: "#levels" },
  { id: "entities", label: "ENTITIES", href: "#entities" },
  { id: "more-fun-intel", label: "FUN INTEL", href: "#more-fun-intel" },
  { id: "archive", label: "TERM-07", href: "#archive" },
  { id: "steam-wishlist", label: "STEAM", href: "#steam-wishlist" },
  { id: "early-access", label: "EARLY ACCESS", href: "#early-access" },
  { id: "teaser", label: "TAPE-07", href: "#teaser" },
  { id: "concept-arts", label: "CONCEPT ARTS", href: "#concept-arts" },
];

interface BackroomsSubNavProps {
  activeSection?: string;
}

export function BackroomsSubNav({
  activeSection = "about-game",
}: BackroomsSubNavProps) {
  return (
    <div className="sticky top-16 z-40 border-b-2 border-[#595444] bg-[#d6d0bc] text-[#151410]">
      {/* Classic Window Title Bar */}
      <div className="retro-titlebar flex items-center justify-between gap-2 px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] sm:text-sm">
        <div className="flex items-center gap-2 truncate">
          <span className="inline-block h-2.5 w-2.5 border border-[#f5e5a4] bg-[#d4b85e]" />
          <span className="truncate">
            M.E.G. ARCHIVE PORTAL v2.4 &mdash; BACKROOMS: LOST IN TIME [INDEX.HTM]
          </span>
        </div>
        <div className="hidden shrink-0 items-center gap-1 sm:flex" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
          <span className="retro-win-btn">×</span>
        </div>
      </div>

      {/* Classic Browser Address / Location Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#7a7461] bg-[#cfc8b3] px-3.5 py-2 font-mono text-xs sm:text-[13px]">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <Link
            href="/"
            className="retro-btn shrink-0 px-3 py-1 font-bold uppercase tracking-[0.08em]"
          >
            &larr; R&amp;R Games
          </Link>
          <span className="hidden text-[#4c483b] sm:inline">LOCATION:</span>
          <div className="retro-inset min-w-0 flex-1 truncate px-3 py-1 text-[#1b1a14]">
            http://meg-archive.internal/games/backrooms-lost-in-time/index.htm
          </div>
        </div>
        <span className="hidden shrink-0 items-center gap-2 border border-[#4f4b3d] bg-[#161a15] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#b4d69c] md:inline-flex">
          <span className="retro-blink inline-block h-2 w-2 bg-[#8fe06c]" />
          SIGNAL ACTIVE
        </span>
      </div>

      {/* Classic Horizontal Bracket Directory Strip */}
      <nav
        aria-label="Backrooms: Lost In Time sections"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar bg-[#e5dec9] px-3.5 py-2.5 font-mono text-[13px] sm:text-sm"
      >
        {NAV_LINKS.map((item, idx) => {
          const isActive = activeSection === item.id;
          return (
            <React.Fragment key={item.href}>
              {idx > 0 && (
                <span className="text-[#8a836f] select-none" aria-hidden="true">
                  |
                </span>
              )}
              <a
                href={item.href}
                className={`shrink-0 px-2 py-1 uppercase tracking-[0.08em] transition-colors ${
                  isActive
                    ? "bg-[#18355c] font-bold text-[#f7e9a8]"
                    : "text-[#103673] underline decoration-[#103673]/50 underline-offset-2 hover:bg-[#d4ccaf] hover:text-[#7c2511]"
                }`}
              >
                [{item.label}]
              </a>
            </React.Fragment>
          );
        })}
      </nav>
    </div>
  );
}
