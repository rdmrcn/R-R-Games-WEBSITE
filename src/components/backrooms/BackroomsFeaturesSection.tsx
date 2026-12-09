import React from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { BLIT_ASSETS, type GameAsset } from "@/data/assets";
import { GAMEPLAY_FEATURES } from "@/data/backrooms";

interface BackroomsFeaturesSectionProps {
  onSelectAsset: (asset: GameAsset) => void;
}

export function BackroomsFeaturesSection({
  onSelectAsset,
}: BackroomsFeaturesSectionProps) {
  return (
    <section id="features" className="scroll-mt-56 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
        <span>DOCUMENT 02 // SPECS.HTM &mdash; GAMEPLAY FEATURES</span>
        <span className="flex gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8e8772] pb-3">
          <div>
            <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
              [SECTION 2.0] // CORE SYSTEMS
            </p>
            <h2 className="mt-1 font-mono text-2xl font-bold text-[#14130f] sm:text-[1.8rem]">
              Explore, Investigate &amp; Survive Together
            </h2>
          </div>
          <span className="font-mono text-xs font-semibold uppercase text-[#544f42]">
            6 LOGGED SYSTEMS
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
          {/* Classic Striped HTML Specification Table */}
          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full border-collapse border border-[#6e6857] text-left">
              <thead>
                <tr className="bg-[#cfc7ae] font-mono text-xs uppercase tracking-[0.1em] text-[#1e1c16]">
                  <th className="w-[84px] border border-[#6e6857] px-3 py-2.5">
                    CODE
                  </th>
                  <th className="w-[205px] border border-[#6e6857] px-3 py-2.5">
                    SYSTEM
                  </th>
                  <th className="border border-[#6e6857] px-3 py-2.5">
                    FIELD DESCRIPTION
                  </th>
                </tr>
              </thead>
              <tbody className="text-[15px] leading-relaxed sm:text-base">
                {GAMEPLAY_FEATURES.map((feature, index) => (
                  <tr
                    key={feature.code}
                    className={index % 2 === 0 ? "bg-[#f6f2e4]" : "bg-[#eae3cd]"}
                  >
                    <td className="border border-[#6e6857] px-3 py-3 align-top font-mono text-[13px] font-bold text-[#8a5b14]">
                      {feature.code}
                    </td>
                    <td className="border border-[#6e6857] px-3 py-3 align-top font-mono text-sm font-bold text-[#14130f]">
                      {feature.title}
                    </td>
                    <td className="border border-[#6e6857] px-3 py-3 align-top text-[#2b2922]">
                      {feature.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Dedicated Separate Compact Co-op "Have Fun With Friends" Click-to-Zoom Photo */}
          <aside className="lg:col-span-4">
            <div className="retro-window">
              <div className="retro-titlebar-amber flex items-center justify-between px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.1em]">
                <span>COOP_SNAPSHOT.PNG</span>
                <span>CLICK TO ZOOM</span>
              </div>
              <div className="bg-[#ebe5d2] p-3">
                <button
                  type="button"
                  onClick={() => onSelectAsset(BLIT_ASSETS.coopFriends)}
                  aria-label="Zoom co-op screenshot: Play Co-op and Have Fun With Friends"
                  className="retro-inset block w-full overflow-hidden bg-black p-1 text-left"
                >
                  <div className="relative aspect-[5/4] w-full">
                    <Image
                      src={BLIT_ASSETS.coopFriends.src}
                      alt={BLIT_ASSETS.coopFriends.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 280px"
                      className="object-cover object-[center_32%]"
                    />
                  </div>
                </button>

                <div className="mt-3 space-y-2">
                  <h3 className="font-mono text-sm font-bold uppercase text-[#14130f]">
                    Play Co-op &amp; Have Fun With Friends
                  </h3>
                  <p className="text-sm leading-relaxed text-[#353229]">
                    Surviving alongside friends brings tense coordination&mdash;and
                    unforgettable chaotic moments when an expedition goes
                    sideways.
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectAsset(BLIT_ASSETS.coopFriends)}
                    className="retro-btn mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.08em]"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Inspect Full Image</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
