import React from "react";
import Image from "next/image";
import { BRAND_ASSETS } from "@/data/branding";

const PRINCIPLES = [
  {
    index: "01",
    title: "Creative Identity First",
    body: "Each project under R&R Games is art-directed around its own mood, mechanics, and world rather than forcing every game into one house genre.",
  },
  {
    index: "02",
    title: "Atmosphere & Gameplay Depth",
    body: "We focus on lighting, spatial storytelling, sound design, and responsive systems that hold tension and reward attentive play.",
  },
  {
    index: "03",
    title: "Independent Development & Publishing",
    body: "R&R Games operates as a long-term independent studio focused on building and publishing original commercial releases directly for players.",
  },
];

export function AboutStudioSection() {
  return (
    <section
      id="studio"
      className="border-b border-corp-border bg-corp-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Corporate 3D Identity Emblem + Geometric Studio Study */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-corp-border bg-corp-bg">
              <div className="flex items-center justify-between border-b border-corp-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                <span>CORPORATE IDENTITY</span>
                <span className="text-corp-silver">R&amp;R GAMES</span>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-corp-bg">
                <Image
                  src={BRAND_ASSETS.dimensional3dWebp}
                  alt="R&R Games official 3D dimensional studio logo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="border border-corp-border bg-corp-bg">
              <div className="flex items-center justify-between border-b border-corp-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                <span>GEOMETRIC STUDY // 02</span>
                <span>STUDIO MARK SYSTEM</span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#131720]">
                <Image
                  src={BRAND_ASSETS.corporateArtworkSvg}
                  alt="R&R Games custom geometric architectural vector illustration"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Studio Manifesto & Ruled Principles */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
              About the Studio
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
              An independent studio built for original worlds and long-term
              craft.
            </h2>

            <div className="mt-6 max-w-[62ch] space-y-4 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
              <p>
                R&amp;R Games is an independent game development and publishing
                studio. We create original games grounded in strong atmosphere,
                thoughtful worldbuilding, and memorable gameplay.
              </p>
              <p>
                Rather than tying our studio identity to a single franchise or
                genre, we give every project its own distinct visual direction
                and dedicated space—beginning with our upcoming cooperative
                horror release,{" "}
                <span className="text-corp-ink">Backrooms: Lost In Time</span>.
              </p>
            </div>

            <div className="mt-10 divide-y divide-corp-border border-y border-corp-border">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs text-corp-silver sm:col-span-1">
                    {item.index}
                  </span>
                  <h3 className="font-display text-sm font-semibold text-corp-ink sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-corp-muted sm:col-span-7">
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
