"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BRAND_ASSETS } from "@/data/branding";
import { SITE_CONFIG } from "@/config/site";
import { trackEvent } from "@/lib/analytics/client";

const HERO_DISCIPLINES = [
  { num: "01", label: "Multiplayer Games" },
  { num: "02", label: "High-Quality Horror" },
  { num: "03", label: "Mobile Games & Apps" },
  { num: "04", label: "Automation Projects" },
];

export function StudioHero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#090b0f] text-corp-ink"
    >
      {/* Full-Bleed Cinematic 3D Black R&R Cube Backdrop (Remedy / Bloober Style) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={BRAND_ASSETS.blackCube3dWebp}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] opacity-85 sm:object-[66%_center]"
        />
        {/* Multi-stop cinematic readability gradient: crisp obsidian left, illuminated 3D cube right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090b0f] via-[#090b0f]/82 to-[#090b0f]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090b0f] via-transparent to-[#090b0f]/55" />
      </div>

      {/* Main Left-Aligned Editorial Hero Content */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 items-center px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-corp-silver">
            <span className="h-[1px] w-8 bg-corp-silver/70" aria-hidden="true" />
            <span>R&amp;R Games &middot; Independent Studio</span>
          </div>

          <h1 className="mt-7 font-display text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.75rem]">
            WE BUILD WORLDS
            <span className="mt-1.5 block text-corp-silver/90">
              YOU DON&apos;T FORGET.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#b9c0cc] sm:text-lg">
            An independent game development and software studio crafting
            atmospheric multiplayer horror games for PC on Steam, alongside
            focused mobile games, apps, and automation systems.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={SITE_CONFIG.featuredGamePath}
              onClick={() =>
                trackEvent("backrooms_card_click", {
                  source: "hero_primary_cta",
                })
              }
              className="group inline-flex items-center gap-2.5 bg-white px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#090b0f] transition-all hover:bg-[#f3de8a]"
            >
              <span>Explore Backrooms: Lost In Time</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/#vision"
              onClick={() =>
                trackEvent("nav_click", { target: "hero_studio_focus" })
              }
              className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/[0.09]"
            >
              <span>Inside the Studio</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Edge-to-Edge Translucent Studio Discipline Strip */}
      <div className="relative border-t border-white/[0.08] bg-[#090b0f]/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-white/[0.07] sm:divide-y-0 lg:grid-cols-4">
          {HERO_DISCIPLINES.map((item) => (
            <div
              key={item.num}
              className="flex items-center justify-between px-5 py-4 sm:px-8"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-corp-muted">
                {item.num}
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-corp-ink">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
