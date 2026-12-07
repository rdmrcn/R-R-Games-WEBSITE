import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND_ASSETS } from "@/data/branding";

const PRODUCTION_STEPS = [
  {
    code: "01",
    title: "Level Design & Lighting",
    detail:
      "Every corridor, sightline, and shadow is authored intentionally for suspense and player readability.",
  },
  {
    code: "02",
    title: "Spatial Audio & Tension",
    detail:
      "Grounded ambient soundscapes, directional audio cues, and deliberate silence build genuine immersion.",
  },
  {
    code: "03",
    title: "Multiplayer Systems",
    detail:
      "Engineered for smooth cooperative sessions where communication and shared tension come alive.",
  },
];

export function StudioCraftSection() {
  return (
    <section
      id="production"
      className="scroll-mt-20 border-b border-white/[0.07] bg-[#0f1218] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left: Clean Uncluttered AAA Studio Workstation Photography */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/[0.08] bg-black shadow-2xl shadow-black/60">
              <Image
                src={BRAND_ASSETS.studioCraftWebp}
                alt="R&R Games minimalist dark game development workstation displaying 3D level lighting and audio production gear"
                fill
                sizes="(max-width: 1024px) 100vw, 820px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090b0f]/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-corp-silver">
                <span>R&amp;R Games // Production Pipeline</span>
                <span>3D Worlds &middot; Audio &middot; Co-op</span>
              </div>
            </div>
          </div>

          {/* Right: Minimalist Editorial Copy */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-corp-silver">
              03 // In-House Production
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
              From Greybox to Final Polish.
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
              Before a project ever reaches players on Steam or mobile, we
              iterate relentlessly on level pacing, lighting contrast, audio
              depth, and multiplayer stability.
            </p>

            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PRODUCTION_STEPS.map((item) => (
                <div key={item.code} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-corp-silver">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-corp-muted sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/#featured-game"
                className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#f3de8a]"
              >
                <span>See Our Active Flagship Project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
