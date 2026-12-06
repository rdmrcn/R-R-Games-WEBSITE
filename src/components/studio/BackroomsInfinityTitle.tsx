import React from "react";

/**
 * Bold geometric white Backrooms: Lost In Time display title.
 * Keeps "BACKROOMS" clean and distinct, while embedding an original
 * precision clock face directly into the "O" of "LOST IN TIME".
 */
export function BackroomsInfinityTitle() {
  return (
    <div className="flex flex-col items-center select-none text-center">
      {/* Main Line: Clean Bold Geometric White BACKROOMS */}
      <div className="font-display text-4xl font-extrabold uppercase leading-none tracking-[0.09em] text-white drop-shadow-[0_4px_22px_rgba(0,0,0,0.92)] sm:text-6xl lg:text-[4.65rem]">
        BACKROOMS
      </div>

      {/* Screen-reader accessible full title */}
      <span className="sr-only">Backrooms: Lost In Time</span>

      {/* Subtitle Line: L [PRECISION CLOCK O] ST IN TIME */}
      <div
        aria-hidden="true"
        className="mt-2.5 flex items-center justify-center gap-3 font-display text-xl font-extrabold uppercase leading-none tracking-[0.26em] text-[#f5e39d] drop-shadow-[0_3px_16px_rgba(0,0,0,0.94)] sm:mt-3 sm:text-3xl lg:text-[2.15rem]"
      >
        <span className="hidden h-[2px] w-8 bg-[#f3de8a]/70 sm:inline-block" />

        <span className="inline-flex items-center">
          <span>L</span>

          {/* Original Precision Clock Face inside the "O" of LOST */}
          <span
            className="mx-[0.04em] mr-[0.26em] inline-flex items-center justify-center align-middle"
            style={{ width: "0.94em", height: "0.94em" }}
          >
            <svg
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full overflow-visible"
            >
              {/* Outer bold ring matching geometric "O" stroke weight */}
              <circle
                cx="32"
                cy="32"
                r="25"
                stroke="#F5E39D"
                strokeWidth="7"
              />
              {/* Subtle inner recessed clock track */}
              <circle
                cx="32"
                cy="32"
                r="19"
                stroke="#F5E39D"
                strokeOpacity="0.32"
                strokeWidth="1.2"
              />
              {/* 12 / 3 / 6 / 9 crisp dial ticks */}
              <line x1="32" y1="11.5" x2="32" y2="16.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="32" y1="47.5" x2="32" y2="52.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="11.5" y1="32" x2="16.5" y2="32" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="47.5" y1="32" x2="52.5" y2="32" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />

              {/* Hour hand */}
              <line
                x1="32"
                y1="32"
                x2="32"
                y2="20"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Slowly rotating minute hand */}
              <g className="origin-[32px_32px] animate-[spin_20s_linear_infinite]">
                <line
                  x1="32"
                  y1="32"
                  x2="43"
                  y2="25"
                  stroke="#F5E39D"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </g>

              {/* Center pin */}
              <circle cx="32" cy="32" r="3" fill="#FFFFFF" />
            </svg>
          </span>

          <span>ST IN TIME</span>
        </span>

        <span className="hidden h-[2px] w-8 bg-[#f3de8a]/70 sm:inline-block" />
      </div>
    </div>
  );
}
