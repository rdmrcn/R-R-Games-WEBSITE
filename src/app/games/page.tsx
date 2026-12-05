import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_GAMES } from "@/data/games";
import { GameCard } from "@/components/studio/GameCard";

export const metadata: Metadata = {
  title: "Games Portfolio & Upcoming Releases",
  description:
    "Explore the official R&R Games portfolio of original independent titles, beginning with our upcoming cooperative survival horror release Backrooms: Lost In Time.",
  alternates: { canonical: "/games" },
};

export default function GamesCatalogPage() {
  return (
    <div className="bg-corp-bg text-corp-ink">
      <section className="border-b border-corp-border py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 border-b border-corp-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
                R&amp;R Games // Portfolio
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-corp-ink sm:text-5xl">
                Games &amp; Upcoming Releases
              </h1>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-corp-muted sm:text-base">
              Every project published by R&amp;R Games receives its own visual
              direction, dedicated game website, and community channels.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {STUDIO_GAMES.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>

          {/* Multi-title scalability row */}
          <div className="mt-14 border-y border-corp-border py-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-corp-muted sm:col-span-2">
                FUTURE RELEASES
              </span>
              <p className="text-sm text-corp-muted sm:col-span-7">
                R&amp;R Games is structured for long-term independent
                development and publishing. Future titles will appear here as
                they are officially announced.
              </p>
              <div className="sm:col-span-3 sm:text-right">
                <Link
                  href="/studio#press-kit"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-corp-silver underline decoration-corp-navy-accent underline-offset-4 hover:text-white"
                >
                  Press &amp; Brand Assets &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
