import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND_ASSETS } from "@/data/branding";

const PRODUCTION_PILLARS = [
  {
    code: "01",
    title: "Level Design & Lighting",
    detail:
      "Every corridor, sightline, and shadow is authored intentionally to build suspense and clear player readability.",
  },
  {
    code: "02",
    title: "Spatial Audio & Tension",
    detail:
      "Grounded ambient soundscapes, directional audio cues, and silence work together to make worlds feel alive.",
  },
  {
    code: "03",
    title: "Multiplayer Architecture",
    detail:
      "Built for smooth cooperative sessions where communication, shared objectives, and unpredictable encounters shine.",
  },
];

export function StudioCraftSection() {
  return (
    <section
      id="production"
      className="scroll-mt-20 border-b border-corp-border bg-corp-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Custom Studio Production & Level-Design Visual */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-corp-border bg-corp-bg shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-corp-border bg-[#141821] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                <span>R&amp;R GAMES // PRODUCTION PIPELINE</span>
                <span className="text-corp-silver">WORLD &amp; AUDIO CRAFT</span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src={BRAND_ASSETS.studioCraftWebp}
                  alt="R&R Games minimalist dark game development workstation displaying 3D level lighting and audio production gear"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-center"
                />
              </div>

              <div className="grid grid-cols-3 divide-x divide-corp-border border-t border-corp-border bg-corp-bg px-2 py-3 text-center font-mono text-[10px] uppercase tracking-[0.14em]">
                <div>
                  <p className="text-corp-muted">Design</p>
                  <p className="mt-0.5 text-corp-ink">3D Worlds</p>
                </div>
                <div>
                  <p className="text-corp-muted">Audio</p>
                  <p className="mt-0.5 text-corp-ink">Spatial Sound</p>
                </div>
                <div>
                  <p className="text-corp-muted">Systems</p>
                  <p className="mt-0.5 text-corp-ink">Co-op &amp; Tools</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Studio Development Philosophy Leading Into Backrooms Showcase */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-corp-silver">
              Inside Our Development Approach
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-corp-ink sm:text-4xl">
              Built in-House From Greybox to Final Polish
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
              Before a release ever reaches players on Steam or mobile, our team
              iterates closely on level pacing, lighting contrast, audio depth,
              and multiplayer reliability—ensuring every project launches with
              strong identity and technical polish.
            </p>

            <div className="mt-7 divide-y divide-corp-border border-y border-corp-border">
              {PRODUCTION_PILLARS.map((item) => (
                <div key={item.code} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-corp-silver">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-corp-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-corp-muted sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/#featured-game"
                className="inline-flex items-center gap-2 border border-corp-navy-accent bg-corp-navy px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-corp-ink transition-colors hover:border-corp-silver hover:bg-corp-navy-accent"
              >
                <span>See Our Active Project</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/news"
                className="font-mono text-xs uppercase tracking-[0.14em] text-corp-silver underline decoration-corp-border underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                Latest Development News
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
