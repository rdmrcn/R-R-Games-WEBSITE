"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { StudioGame } from "@/data/games";
import { trackEvent } from "@/lib/analytics/client";

interface GameCardProps {
  game: StudioGame;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <article className="grid grid-cols-1 border border-corp-border bg-corp-surface lg:grid-cols-12">
      {/* Unobstructed Portfolio Screenshot */}
      <Link
        href={game.href}
        onClick={() =>
          trackEvent("backrooms_card_click", {
            source: "upcoming_releases_card",
            game: game.slug,
          })
        }
        className="group relative block aspect-[16/10] w-full overflow-hidden bg-black lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
      >
        <Image
          src={game.portfolioImage}
          alt={game.portfolioImageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </Link>

      {/* Release Specification Column */}
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-corp-border pb-4 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="text-corp-muted">{game.catalogId}</span>
            <span className="border border-corp-navy-accent bg-corp-navy px-2.5 py-1 text-[10px] font-semibold text-corp-ink">
              {game.status}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-corp-ink sm:text-3xl">
            {game.title}
          </h3>
          <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-corp-silver">
            {game.genre} &middot; {game.players}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-corp-muted">
            {game.summary}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-corp-border pt-5">
          <span className="font-mono text-[11px] text-corp-muted">
            {game.platform}
          </span>
          <Link
            href={game.href}
            onClick={() =>
              trackEvent("backrooms_card_click", {
                source: "upcoming_releases_cta",
                game: game.slug,
              })
            }
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-corp-ink underline decoration-corp-silver/60 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
          >
            <span>Open Dedicated Game Page</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
