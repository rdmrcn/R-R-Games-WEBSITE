"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { STUDIO_GAMES } from "@/data/games";
import { trackEvent } from "@/lib/analytics/client";

export function FeaturedGameSection() {
  const featured = STUDIO_GAMES.find((g) => g.featured) || STUDIO_GAMES[0];

  return (
    <section
      id="featured-game"
      className="border-b border-corp-border bg-corp-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-corp-border pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
              Featured Game
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
              {featured.title}
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-corp-muted">
            {featured.status} &middot; {featured.platform}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Authentic Unobstructed In-Game Screenshot */}
          <div className="lg:col-span-8">
            <Link
              href={featured.href}
              onClick={() =>
                trackEvent("backrooms_card_click", {
                  source: "featured_game_image",
                  game: featured.slug,
                })
              }
              className="group block border border-corp-border bg-corp-bg"
            >
              <div className="flex items-center justify-between border-b border-corp-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                <span>AUTHENTIC IN-GAME CAPTURE // LEVEL SEWERS</span>
                <span className="text-corp-silver group-hover:text-white transition-colors">
                  OPEN GAME PAGE &rarr;
                </span>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                <Image
                  src={featured.featuredImage}
                  alt={featured.featuredImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover object-[center_42%] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
            </Link>
          </div>

          {/* Editorial Introduction & EXPLORE THE GAME CTA */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-corp-muted">
                {featured.genre} &middot; {featured.players}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
                {featured.summary}
              </p>
            </div>

            <dl className="divide-y divide-corp-border border-y border-corp-border font-mono text-xs">
              <div className="flex items-center justify-between py-3">
                <dt className="uppercase tracking-[0.14em] text-corp-muted">
                  Status
                </dt>
                <dd className="text-corp-ink">{featured.status}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="uppercase tracking-[0.14em] text-corp-muted">
                  Publisher
                </dt>
                <dd className="text-corp-ink">R&amp;R Games</dd>
              </div>
            </dl>

            <div>
              <Link
                href={featured.href}
                onClick={() =>
                  trackEvent("backrooms_card_click", {
                    source: "featured_explore_button",
                    game: featured.slug,
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2.5 bg-corp-navy px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-corp-ink border border-corp-navy-accent transition-colors hover:border-corp-silver hover:bg-corp-navy-accent sm:w-auto"
              >
                <span>EXPLORE THE GAME</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
