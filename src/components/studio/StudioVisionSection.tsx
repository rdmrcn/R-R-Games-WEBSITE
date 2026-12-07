import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const STUDIO_ETHOS = [
  {
    code: "01",
    title: "Atmosphere Over Formula",
    body: "Every game begins with tension, lighting, spatial audio, and clear creative identity—never generic templates.",
  },
  {
    code: "02",
    title: "Built for Shared Play",
    body: "We design cooperative systems where communication, unpredictable moments, and teamwork drive replayability.",
  },
  {
    code: "03",
    title: "Independent Craft & Engineering",
    body: "From desktop PC games on Steam to mobile apps and automation tooling, we build reliable software engineered to last.",
  },
];

export function StudioVisionSection() {
  return (
    <section
      id="vision"
      className="scroll-mt-20 border-b border-white/[0.07] bg-[#0f1218] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Oversized Editorial Studio Manifesto (Remedy / Frictional Style) */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-corp-silver">
              01 // Studio Manifesto
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Independent scale.{" "}
              <span className="text-corp-silver/80">
                Uncompromising atmosphere.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-corp-muted sm:text-[17px]">
              R&amp;R Games exists to create distinct, player-first worlds
              rather than chasing fleeting trends. We combine dark, immersive
              game direction with grounded technical engineering across PC,
              mobile, and custom automation projects.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/studio"
                className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#f3de8a]"
              >
                <span>About R&amp;R Games &amp; Press Kit</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/news"
                className="font-mono text-xs uppercase tracking-[0.16em] text-corp-muted transition-colors hover:text-white"
              >
                Read Latest News &rarr;
              </Link>
            </div>
          </div>

          {/* Right: Clean Hairline-Separated Principles (No Heavy Box Clutter) */}
          <div className="divide-y divide-white/[0.09] border-y border-white/[0.09] lg:col-span-6">
            {STUDIO_ETHOS.map((item) => (
              <div
                key={item.code}
                className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-corp-silver sm:col-span-2">
                  {item.code}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
