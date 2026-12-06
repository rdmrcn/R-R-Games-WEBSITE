import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND_ASSETS } from "@/data/branding";

const STUDIO_GOALS = [
  {
    code: "01",
    label: "Player-First Atmosphere",
    text: "Every project starts with world design, tension, and gameplay clarity—never generic templates.",
  },
  {
    code: "02",
    label: "Engineered for Reliability",
    text: "Clean networking, smooth frame pacing, and thoughtful software engineering across games and tools.",
  },
  {
    code: "03",
    label: "Long-Term Independent Vision",
    text: "Building an enduring independent catalog across PC, mobile, and automation without compromising identity.",
  },
];

export function StudioVisionSection() {
  return (
    <section
      id="vision"
      className="scroll-mt-20 border-b border-corp-border bg-corp-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Studio Vision, Manifesto & Player/Partner Message */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-corp-silver">
              Studio Direction &amp; Vision
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-corp-ink sm:text-4xl">
              Crafting Memorable Worlds &amp; Precision Software
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
              At <strong className="font-semibold text-corp-ink">R&amp;R Games</strong>,
              we believe independent studios thrive when craft comes first. Our
              goal is to create games players remember long after they close
              the screen—combining intense cooperative multiplayer, atmospheric
              horror design, crisp mobile software, and practical automation.
            </p>

            <div className="mt-7 divide-y divide-corp-border border-y border-corp-border">
              {STUDIO_GOALS.map((goal) => (
                <div key={goal.code} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-corp-silver">
                    {goal.code}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-corp-ink">
                      {goal.label}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-corp-muted sm:text-sm">
                      {goal.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/#platforms"
                className="inline-flex items-center gap-2 border border-corp-navy-accent bg-corp-navy px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-corp-ink transition-colors hover:border-corp-silver hover:bg-corp-navy-accent"
              >
                <span>Our Platforms &amp; Focus</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/studio"
                className="font-mono text-xs uppercase tracking-[0.14em] text-corp-silver underline decoration-corp-border underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                Press &amp; Brand Assets
              </Link>
            </div>
          </div>

          {/* Right: Bespoke 3D Matte-Black Cube Engraved with R&R */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-corp-border bg-[#0c0e13] shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-corp-border bg-corp-bg/80 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                <span>R&amp;R GAMES // STUDIO EMBLEM</span>
                <span className="text-corp-silver">3D EDITION</span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0e13]">
                <Image
                  src={BRAND_ASSETS.blackCube3dWebp}
                  alt="R&R Games 3D matte-black cube engraved with brushed silver R&R emblem"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-center"
                />
              </div>

              <div className="grid grid-cols-2 divide-x divide-corp-border border-t border-corp-border bg-corp-bg px-2 py-3 text-center font-mono text-[10px] uppercase tracking-[0.16em]">
                <div className="px-2">
                  <p className="text-corp-muted">Primary Focus</p>
                  <p className="mt-0.5 text-corp-ink">Steam PC &amp; Co-op</p>
                </div>
                <div className="px-2">
                  <p className="text-corp-muted">Secondary Division</p>
                  <p className="mt-0.5 text-corp-ink">Mobile &amp; Automation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
