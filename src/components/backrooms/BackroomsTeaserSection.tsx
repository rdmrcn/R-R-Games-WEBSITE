"use client";

import React from "react";
import { AlertTriangle, Play, RotateCcw, VolumeX } from "lucide-react";

/**
 * Retro M.E.G. Media Player slot preserved at the bottom of the Backrooms page.
 * Currently displays an authentic "MEDIA NOT FOUND" state until the final
 * replacement teaser clip is uploaded.
 */
export function BackroomsTeaserSection() {
  return (
    <section id="teaser" className="scroll-mt-56 retro-window">
      {/* Classic Retro Media Player Window Chrome */}
      <div className="retro-titlebar-dark flex items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] sm:text-sm">
        <span className="truncate">
          MEDIA_PLAYER.EXE &mdash; TAPE // ARCHIVAL VIDEO SLOT [MEDIA NOT FOUND]
        </span>
        <span className="flex shrink-0 gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
          <span className="retro-win-btn">×</span>
        </span>
      </div>

      <div className="bg-[#d6d0bc] p-3.5 text-[#151410] sm:p-5">
        {/* Heading + Description Strip */}
        <div className="retro-inset mb-3.5 flex flex-col justify-between gap-3 bg-[#f3ede0] p-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#8f2d14]">
              VIDEO ARCHIVE SLOT // STATUS: MEDIA NOT FOUND
            </p>
            <h2 className="mt-1 font-mono text-2xl font-bold text-[#14130f] sm:text-[1.75rem]">
              Teaser Footage Pending Upload
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#38352b]">
            This archival tape deck is reserved for an upcoming{" "}
            <strong>Backrooms: Lost In Time</strong> video clip. New official
            footage will be mounted here once ready.
          </p>
        </div>

        {/* Classic LCD Deck Readout Bar */}
        <div className="retro-inset-dark mb-2.5 flex flex-wrap items-center justify-between gap-2 bg-[#0d120e] px-3.5 py-2.5 font-mono text-[13px] uppercase tracking-[0.12em]">
          <span className="text-[#e6c96c]">
            TAPE // ARCHIVAL CLIP SLOT &mdash; BLIT
          </span>
          <span className="text-[#e07b67]">
            STATE: MEDIA NOT FOUND &middot; NO SIGNAL
          </span>
        </div>

        {/* Sunken Retro CRT Monitor Viewport: MEDIA NOT FOUND */}
        <div className="retro-inset-dark retro-crt-scanlines relative aspect-video w-full overflow-hidden bg-[#080a09] p-4 sm:p-8">
          <div className="flex h-full w-full flex-col items-center justify-center border border-[#2d322b] bg-[#0b0e0c]/95 px-4 text-center font-mono">
            <div className="inline-flex items-center gap-2 border border-[#a84432]/70 bg-[#26110d] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#f08b78]">
              <AlertTriangle className="h-4 w-4" />
              <span>ERR_404 // NO TAPE MOUNTED</span>
            </div>

            <p className="mt-5 text-2xl font-bold uppercase tracking-[0.22em] text-[#f3eee0] sm:text-4xl">
              MEDIA NOT FOUND
            </p>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#b2af9d] sm:text-base">
              REQUESTED ARCHIVAL FOOTAGE IS CURRENTLY UNAVAILABLE ON TERMINAL 07.
              A NEW VIDEO CLIP WILL BE UPLOADED TO THIS SLOT SOON.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-[0.14em] text-[#8d9488]">
              <span>CHANNEL: AUX-07</span>
              <span>&middot;</span>
              <span>TIMECODE: --:-- / --:--</span>
              <span>&middot;</span>
              <span className="retro-blink text-[#d9c378]">AWAITING SIGNAL_</span>
            </div>
          </div>
        </div>

        {/* Disabled Classic Tactile 3D Deck Transport Controls (Ready for Future Clip) */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em]">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="retro-btn inline-flex cursor-not-allowed items-center gap-2 px-4 py-2 text-[#6b6658] opacity-70"
            >
              <Play className="h-4 w-4" />
              <span>Play</span>
            </button>

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="retro-btn inline-flex cursor-not-allowed items-center gap-2 px-4 py-2 text-[#6b6658] opacity-70"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="retro-btn inline-flex cursor-not-allowed items-center gap-2 px-4 py-2 text-[#6b6658] opacity-70"
            >
              <VolumeX className="h-4 w-4" />
              <span>No Audio</span>
            </button>
          </div>

          <div className="retro-inset px-3.5 py-2 font-mono text-xs uppercase tracking-[0.1em] text-[#3f3c31]">
            VIDEO SLOT RESERVED &middot; BLIT // R&amp;R GAMES
          </div>
        </div>
      </div>
    </section>
  );
}
