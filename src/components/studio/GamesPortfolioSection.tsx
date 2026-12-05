import React from "react";
import { STUDIO_GAMES } from "@/data/games";
import { GameCard } from "./GameCard";

export function GamesPortfolioSection() {
  return (
    <section
      id="games"
      className="border-b border-studio-rule bg-studio-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-studio-brass">
              01 / Our Games
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-studio-ink sm:text-4xl">
              Studio Catalog
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-lg md:justify-self-end text-sm leading-relaxed text-studio-muted">
            Built to grow across multiple original releases. Each project gets
            its own visual identity and dedicated presence under the R&amp;R
            Games banner.
          </p>
        </div>

        {/* Dynamic Games Portfolio */}
        <div className="mt-12 space-y-14">
          {STUDIO_GAMES.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>

        {/* Understated Future Slate Row */}
        <div className="mt-14 border-y border-studio-rule py-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-studio-muted sm:col-span-2">
              PROJECT 02+
            </span>
            <p className="text-sm text-studio-muted sm:col-span-8">
              <strong className="font-medium text-studio-ink">
                Future Studio Slate
              </strong>{" "}
              &mdash; Additional original titles will join the R&amp;R Games
              catalog as development progresses beyond Backrooms: Lost In Time.
            </p>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-studio-muted sm:col-span-2 sm:text-right">
              Unannounced
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
