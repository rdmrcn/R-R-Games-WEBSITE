import React from "react";
import { STUDIO_GAMES } from "@/data/games";
import { GameCard } from "./GameCard";

export function GamesPortfolioSection() {
  return (
    <section
      id="upcoming-releases"
      className="border-b border-corp-border bg-corp-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
              Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
              Upcoming Releases
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-lg md:justify-self-end text-sm leading-relaxed text-corp-muted">
            Our publishing catalog is built to expand across genres and original
            worlds. Each release receives its own standalone page, identity, and
            community channels.
          </p>
        </div>

        {/* Dynamic Multi-Game Catalog */}
        <div className="mt-12 space-y-8">
          {STUDIO_GAMES.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>

        {/* Honest Future Catalog Expansion Row (Zero Invented Titles) */}
        <div className="mt-10 border-y border-corp-border py-5">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-corp-muted sm:col-span-2">
              FUTURE CATALOG
            </span>
            <p className="text-sm text-corp-muted sm:col-span-8">
              Additional original games developed and published by R&amp;R Games
              will be announced here as future projects enter production.
            </p>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-corp-silver sm:col-span-2 sm:text-right">
              Multi-Title Slate
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
