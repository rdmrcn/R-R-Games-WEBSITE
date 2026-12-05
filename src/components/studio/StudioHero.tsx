"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND_ASSETS } from "@/data/branding";
import { SITE_CONFIG } from "@/config/site";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";
import { trackEvent } from "@/lib/analytics/client";

export function StudioHero() {
  return (
    <section
      id="home"
      className="border-b border-corp-border bg-corp-bg text-corp-ink"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Independent Corporate Brand Positioning */}
          <div className="lg:col-span-6">
            <RRGamesLogo variant="hero-lockup" />

            <h1 className="mt-10 font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-corp-ink sm:text-5xl lg:text-[3.65rem]">
              INDEPENDENT WORLDS.
              <span className="block text-corp-silver">
                DISTINCTIVE EXPERIENCES.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-corp-muted sm:text-[17px]">
              R&amp;R Games is an independent game development and publishing
              studio creating immersive worlds and original gaming experiences.
              We build projects driven by atmosphere, focused gameplay, and
              creative identity.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/#featured-game"
                onClick={() =>
                  trackEvent("nav_click", { target: "hero_featured_game" })
                }
                className="inline-flex items-center gap-2.5 bg-corp-ink px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-corp-bg transition-colors hover:bg-corp-silver"
              >
                <span>View Featured Project</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <Link
                href="/#studio"
                onClick={() =>
                  trackEvent("nav_click", { target: "hero_about_studio" })
                }
                className="inline-flex items-center gap-2 border border-corp-border bg-corp-surface px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-corp-ink transition-colors hover:border-corp-silver hover:bg-corp-navy"
              >
                <span>About the Studio</span>
              </Link>
            </div>

            {/* Compact Featured Project Preview Bar (Subtle, Never Dominates Corporate Identity) */}
            <div className="mt-12 border-t border-corp-border pt-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-corp-muted">
                    Current Featured Release
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-corp-ink">
                    Backrooms: Lost In Time{" "}
                    <span className="ml-2 font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-corp-silver">
                      Upcoming Release
                    </span>
                  </p>
                </div>

                <Link
                  href={SITE_CONFIG.featuredGamePath}
                  onClick={() =>
                    trackEvent("backrooms_card_click", {
                      source: "hero_preview_bar",
                    })
                  }
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-corp-silver underline decoration-corp-navy-accent underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  <span>Explore the Game</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Original Corporate 2.5D/3D Studio Editorial Artwork */}
          <div className="lg:col-span-6">
            <div className="border border-corp-border bg-corp-surface">
              <div className="flex items-center justify-between border-b border-corp-border bg-corp-navy/40 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                <span>R&amp;R GAMES // STUDIO ARCHITECTURE</span>
                <span className="text-corp-silver">ORIGINAL VISUAL</span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-corp-bg">
                <Image
                  src={BRAND_ASSETS.corporateArtworkWebp}
                  alt="R&R Games original architectural monolith studio illustration in anthracite, dark navy, and brushed silver"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-2 divide-x divide-corp-border border-t border-corp-border font-mono text-[11px]">
                <div className="px-4 py-3">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Focus
                  </p>
                  <p className="mt-0.5 text-corp-ink">
                    Original Independent Games
                  </p>
                </div>
                <div className="px-4 py-3">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                    Publishing Model
                  </p>
                  <p className="mt-0.5 text-corp-ink">
                    Multi-Title Studio Catalog
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
