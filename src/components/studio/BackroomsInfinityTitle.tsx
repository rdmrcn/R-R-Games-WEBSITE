import React from "react";

/**
 * Bold geometric white Backrooms: Lost In Time display title featuring
 * an integrated infinity-loop ("OO" -> ∞) with precision clock dial ticks
 * and subtle rotating hands evoking being "Lost In Time".
 */
export function BackroomsInfinityTitle() {
  return (
    <div className="flex flex-col items-center select-none text-center">
      {/* Main Line: BACKR [∞ CLOCK] MS */}
      <div className="flex items-center justify-center font-display text-4xl font-extrabold uppercase leading-none tracking-[0.06em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.92)] sm:text-6xl lg:text-[4.65rem]">
        <span>BACKR</span>

        {/* Custom Geometric Infinity-Clock "OO" Glyph */}
        <span
          aria-hidden="true"
          className="mx-[0.02em] inline-flex items-center justify-center align-middle"
          style={{ width: "1.62em", height: "0.78em" }}
        >
          <svg
            viewBox="0 0 162 78"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full overflow-visible"
          >
            {/* Seamless Figure-8 Infinity Loop matching bold geometric stroke weight */}
            <path
              d="M 42 12 C 58 12, 68 23, 81 39 C 94 55, 104 66, 120 66 C 136 66, 149 54, 149 39 C 149 24, 136 12, 120 12 C 104 12, 94 23, 81 39 C 68 55, 58 66, 42 66 C 26 66, 13 54, 13 39 C 13 24, 26 12, 42 12 Z"
              stroke="#FFFFFF"
              strokeWidth="12.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Left Loop: Minimal Clock Dial Ticks & Crisp Golden-White Clock Hands */}
            <g opacity="0.95">
              <line x1="42" y1="21" x2="42" y2="25" stroke="#F3DE8A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="42" y1="53" x2="42" y2="57" stroke="#F3DE8A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="24" y1="39" x2="28" y2="39" stroke="#F3DE8A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="56" y1="39" x2="60" y2="39" stroke="#F3DE8A" strokeWidth="2.4" strokeLinecap="round" />
              {/* Hour hand */}
              <line x1="42" y1="39" x2="42" y2="28" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
              {/* Minute hand (slowly sweeping clockwise) */}
              <g className="origin-[42px_39px] animate-[spin_18s_linear_infinite]">
                <line x1="42" y1="39" x2="52" y2="34" stroke="#F3DE8A" strokeWidth="2.6" strokeLinecap="round" />
              </g>
              <circle cx="42" cy="39" r="3" fill="#F3DE8A" />
            </g>

            {/* Right Loop: Mirrored Timeless Dial & Counter-Drift Hand */}
            <g opacity="0.95">
              <line x1="120" y1="21" x2="120" y2="25" stroke="#F3DE8A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="120" y1="53" x2="120" y2="57" stroke="#F3DE8A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="102" y1="39" x2="106" y2="39" stroke="#F3DE8A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="134" y1="39" x2="138" y2="39" stroke="#F3DE8A" strokeWidth="2.4" strokeLinecap="round" />
              {/* Hour hand */}
              <line x1="120" y1="39" x2="112" y2="31" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
              {/* Counter-rotating time-warp minute hand */}
              <g className="origin-[120px_39px] animate-[spin_26s_linear_infinite_reverse]">
                <line x1="120" y1="39" x2="120" y2="25" stroke="#F3DE8A" strokeWidth="2.6" strokeLinecap="round" />
              </g>
              <circle cx="120" cy="39" r="3" fill="#F3DE8A" />
            </g>
          </svg>
        </span>

        <span>MS</span>
      </div>

      {/* Screen-reader accessible full title */}
      <span className="sr-only">Backrooms: Lost In Time</span>

      {/* Subtitle Line: LOST IN TIME in matching bold geometric white */}
      <div
        aria-hidden="true"
        className="mt-2 flex items-center gap-3 font-display text-lg font-extrabold uppercase tracking-[0.34em] text-[#f5e39d] drop-shadow-[0_3px_14px_rgba(0,0,0,0.92)] sm:mt-2.5 sm:text-2xl lg:text-[1.85rem]"
      >
        <span className="h-[2px] w-6 bg-[#f3de8a]/75 sm:w-10" />
        <span>LOST IN TIME</span>
        <span className="h-[2px] w-6 bg-[#f3de8a]/75 sm:w-10" />
      </div>
    </div>
  );
}
