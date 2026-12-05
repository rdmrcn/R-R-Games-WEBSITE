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
      className="border-b border-blit-rule bg-white py-20 text-blit-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 border-b border-blit-ink/20 pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-blit-blue">
              Gameplay Features
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-blit-ink sm:text-4xl">
              Explore, Investigate &amp; Survive Together
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-md md:justify-self-end text-sm leading-relaxed text-blit-ink-soft">
            Every expedition demands careful observation, resource awareness,
            and teamwork across shifting environments.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Feature Ledger */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-blit-rule border-b border-blit-rule">
              {GAMEPLAY_FEATURES.map((feature, index) => (
                <div
                  key={feature.code}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6 first:pt-0"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-4">
                    <span className="font-mono text-xs font-semibold text-blit-amber">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-base font-semibold text-blit-ink">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-blit-ink-soft sm:col-span-8">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Dedicated Separate Compact Co-op "Have Fun With Friends" Click-to-Zoom Photo */}
          <aside className="lg:col-span-4">
            <div className="border border-blit-ink/25 bg-blit-ivory p-4">
              <div className="flex items-center justify-between border-b border-blit-rule pb-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-blit-blue">
                  CO-OP SNAPSHOT
                </span>
                <span className="text-blit-grey">CLICK TO ZOOM</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectAsset(BLIT_ASSETS.coopFriends)}
                aria-label="Zoom co-op screenshot: Play Co-op and Have Fun With Friends"
                className="group relative mt-3 block w-full overflow-hidden border border-blit-ink/20 bg-black text-left"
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
                <h3 className="font-display text-base font-bold text-blit-ink">
                  Play Co-op &amp; Have Fun With Friends
                </h3>
                <p className="text-xs leading-relaxed text-blit-ink-soft">
                  Surviving alongside friends brings tense coordination—and
                  unforgettable chaotic moments when an expedition goes
                  sideways.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectAsset(BLIT_ASSETS.coopFriends)}
                  className="inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blit-blue underline decoration-blit-blue/40 underline-offset-4 hover:text-blit-ink"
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
