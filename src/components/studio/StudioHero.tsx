import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { BLIT_ASSETS } from "@/data/assets";
import { TikTokIcon } from "@/components/icons/BrandIcons";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";

export function StudioHero() {
  return (
    <section
      id="home"
      className="border-b border-studio-rule bg-studio-bg text-studio-ink"
    >
      {/* Upper Editorial Statement Band */}
      <div className="mx-auto max-w-[1380px] px-4 pb-12 pt-14 sm:px-6 sm:pt-20 lg:px-10 lg:pt-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <RRGamesLogo variant="hero-lockup" />

            <h1 className="mt-9 max-w-3xl text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-studio-ink sm:text-5xl lg:text-[4rem]">
              Independent games built on atmosphere, tension, and craft.
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1.5">
            <p className="max-w-md text-sm leading-relaxed text-studio-muted sm:text-base">
              <span className="text-studio-ink">R&amp;R Games</span> is an
              independent game development and publishing studio creating
              original, atmospheric worlds. Our debut title is{" "}
              <Link
                href={SITE_CONFIG.featuredGamePath}
                className="text-studio-ink underline decoration-studio-brass/70 underline-offset-4 transition-colors hover:text-studio-brass"
              >
                Backrooms: Lost In Time
              </Link>
              .
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href={SITE_CONFIG.featuredGamePath}
                className="inline-flex items-center gap-2.5 bg-studio-ink px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0b0b0a] transition-colors hover:bg-archive-ochre"
              >
                <span>Backrooms: Lost In Time</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <a
                href={SITE_CONFIG.social.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-studio-rule px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-studio-ink transition-colors hover:border-studio-brass hover:text-studio-brass"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
                <span>{SITE_CONFIG.social.tiktok.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Unobstructed Featured Visual Strip */}
      <div className="mx-auto max-w-[1380px] px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <div className="border border-studio-rule bg-studio-surface">
          {/* Archival Caption Header Above Image (Zero Overlay on Art) */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-studio-rule px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="text-studio-muted">
              FEATURED PROJECT 01 // BACKROOMS: LOST IN TIME
            </span>
            <Link
              href={SITE_CONFIG.featuredGamePath}
              className="inline-flex items-center gap-1.5 text-studio-brass hover:text-studio-ink transition-colors"
            >
              <span>Enter Official Game Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <Link
            href={SITE_CONFIG.featuredGamePath}
            className="group relative block aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-black"
          >
            <Image
              src={BLIT_ASSETS.level1.src}
              alt={BLIT_ASSETS.level1.alt}
              fill
              priority
              sizes="(max-width: 1380px) 100vw, 1320px"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015]"
            />
          </Link>

          <div className="grid grid-cols-1 divide-y divide-studio-rule border-t border-studio-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0 font-mono text-[11px]">
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="uppercase tracking-[0.14em] text-studio-muted">
                Genre
              </span>
              <span className="text-studio-ink">Co-op Survival Horror</span>
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="uppercase tracking-[0.14em] text-studio-muted">
                Status
              </span>
              <span className="text-studio-brass">In Development</span>
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="uppercase tracking-[0.14em] text-studio-muted">
                Early Release List
              </span>
              <Link
                href="/games/backrooms-lost-in-time#early-access"
                className="text-studio-ink underline decoration-studio-brass/70 underline-offset-4 hover:text-studio-brass"
              >
                Open Now &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
