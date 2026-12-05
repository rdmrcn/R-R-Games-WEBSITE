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
    <section
      id="features"
      className="border-b border-archive-rule bg-archive-ivory py-20 text-archive-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-archive-ink/20 pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-archive-olive">
              DOCUMENT 02 // FIELD SYSTEMS
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-archive-ink sm:text-4xl">
              Gameplay &amp; Survival
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-md md:justify-self-end text-sm leading-relaxed text-archive-ink-soft">
            Every level demands deliberate observation, resource discipline, and
            calm teamwork when corridors stop making sense.
          </p>
        </div>

        {/* Asymmetric Split: Ruled Editorial Ledger + Separate Compact Zoomable Co-op Photo */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Clean Ruled Editorial Feature Ledger (Zero Generic Icon Cards) */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-archive-rule border-b border-archive-rule">
              {GAMEPLAY_FEATURES.map((feature, index) => (
                <div
                  key={feature.code}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6 first:pt-0"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-4">
                    <span className="font-mono text-xs text-archive-amber">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-archive-ink">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-archive-ink-soft sm:col-span-8">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dedicated Separate Compact Co-op "Have Fun With Friends" Photo (Click to Zoom) */}
          <aside className="lg:col-span-4">
            <div className="border border-archive-ink/25 bg-archive-paper p-4">
              <div className="flex items-center justify-between border-b border-archive-rule pb-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-archive-olive">
                  CO-OP SNAPSHOT
                </span>
                <span className="text-archive-grey">CLICK TO ZOOM</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectAsset(BLIT_ASSETS.coopFriends)}
                aria-label="Zoom co-op screenshot: Play Co-op and Have Fun With Friends"
                className="group relative mt-3 block w-full overflow-hidden border border-archive-ink/20 bg-black text-left"
              >
                <div className="relative aspect-[5/4] w-full">
                  <Image
                    src={BLIT_ASSETS.coopFriends.src}
                    alt={BLIT_ASSETS.coopFriends.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-[center_32%] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </button>

              <div className="mt-4 space-y-2">
                <h3 className="text-base font-semibold text-archive-ink">
                  Play Co-op &amp; Have Fun With Friends
                </h3>
                <p className="text-xs leading-relaxed text-archive-ink-soft">
                  Surviving alongside friends brings tense coordination—and
                  unforgettable chaotic moments when an expedition goes
                  sideways.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectAsset(BLIT_ASSETS.coopFriends)}
                  className="inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-archive-amber underline decoration-archive-amber/50 underline-offset-4 hover:text-archive-ink"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>Inspect Full Image</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
