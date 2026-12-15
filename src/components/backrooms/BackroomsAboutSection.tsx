import React from "react";

export function BackroomsAboutSection() {
  return (
    <section id="about-game" className="scroll-mt-56 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
        <span>OVERVIEW.HTM &mdash; ABOUT THE GAME</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
          [SECTION 1.1] // ABOUT THE GAME
        </p>
        <h2 className="mt-1 font-mono text-2xl font-bold tracking-[-0.02em] text-[#14130f] sm:text-[1.8rem]">
          Cooperative Backrooms Survival Horror
        </h2>

        <div className="retro-inset mt-3.5 p-4 text-[15px] leading-relaxed text-[#292720] sm:text-base">
          Solo and co-op PC release for Steam. Full gameplay systems are listed
          later in the specs file.
        </div>
      </div>
    </section>
  );
}
