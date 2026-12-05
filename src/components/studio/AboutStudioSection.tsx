import React from "react";
import Image from "next/image";
import { BRAND_ASSETS } from "@/data/branding";

const PRINCIPLES = [
  {
    index: "01",
    title: "Atmospheric Worlds",
    body: "Lighting, architecture, sound, and pacing are treated as gameplay systems—building spaces that hold tension without visual clutter.",
  },
  {
    index: "02",
    title: "Memorable Gameplay",
    body: "Readable mechanics that reward exploration, resource awareness, and cooperation whether playing solo or with friends.",
  },
  {
    index: "03",
    title: "Long-Term Studio Vision",
    body: "Structured as an independent developer and publisher focused on delivering multiple original commercial titles over time.",
  },
];

export function AboutStudioSection() {
  return (
    <section
      id="about"
      className="border-b border-studio-rule bg-studio-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Dimensional 3D Studio Emblem Plate */}
          <div className="lg:col-span-5">
            <div className="border border-studio-rule bg-[#090908]">
              <div className="flex items-center justify-between border-b border-studio-rule px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-studio-muted">
                <span>STUDIO IDENTITY</span>
                <span>R&amp;R GAMES</span>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090908]">
                <Image
                  src={BRAND_ASSETS.dimensional3dWebp}
                  alt="R&R Games Official 3D Studio Emblem"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover sepia-[0.14] contrast-[1.06] brightness-[0.95]"
                />
              </div>
            </div>
          </div>

          {/* Borderless Editorial Studio Prose */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-studio-brass">
              02 / About R&amp;R Games
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-studio-ink sm:text-4xl">
              An independent studio focused on immersion, restraint, and craft.
            </h2>

            <div className="mt-6 max-w-[62ch] space-y-4 text-sm leading-relaxed text-studio-muted sm:text-[15px]">
              <p>
                R&amp;R Games is an independent game development and publishing
                studio dedicated to crafting atmospheric worlds and memorable
                gameplay experiences.
              </p>
              <p>
                We focus on grounded visual storytelling, deliberate pacing, and
                experiences built directly for players—starting with{" "}
                <span className="text-studio-ink">Backrooms: Lost In Time</span>{" "}
                and expanding into a multi-title independent catalog.
              </p>
            </div>

            {/* Clean Architectural Principles Ledger (No Repetitive Cards) */}
            <div className="mt-10 divide-y divide-studio-rule border-t border-studio-rule">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs text-studio-brass sm:col-span-1">
                    {item.index}
                  </span>
                  <h3 className="text-sm font-semibold text-studio-ink sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-studio-muted sm:col-span-7">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
