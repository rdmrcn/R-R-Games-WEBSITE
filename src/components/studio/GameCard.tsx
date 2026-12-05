import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { StudioGame } from "@/data/games";

interface GameCardProps {
  game: StudioGame;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <article className="grid grid-cols-1 gap-8 border-t border-studio-rule pt-10 lg:grid-cols-12 lg:gap-12">
      {/* Unobstructed Large Gameplay Frame */}
      <div className="lg:col-span-7">
        <div className="border border-studio-rule bg-studio-bg">
          <div className="flex items-center justify-between border-b border-studio-rule px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-studio-muted">
            <span>{game.catalogId}</span>
            <span>{game.status}</span>
          </div>
          <Link
            href={game.href}
            className="group relative block aspect-[16/10] w-full overflow-hidden bg-black"
          >
            <Image
              src={game.heroImage}
              alt={game.heroImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-[center_42%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </Link>
        </div>
      </div>

      {/* Editorial Game Sheet */}
      <div className="flex flex-col justify-between lg:col-span-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-studio-brass">
            {game.genre} &middot; {game.players}
          </p>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-studio-ink sm:text-4xl">
            {game.title}
          </h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-studio-muted">
            {game.subtitle}
          </p>

          <p className="mt-6 text-sm leading-relaxed text-studio-muted sm:text-[15px]">
            {game.summary}
          </p>

          <dl className="mt-7 divide-y divide-studio-rule border-y border-studio-rule font-mono text-xs">
            <div className="flex items-center justify-between py-2.5">
              <dt className="uppercase tracking-[0.14em] text-studio-muted">
                Focus
              </dt>
              <dd className="text-studio-ink">{game.tags.join(" / ")}</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="uppercase tracking-[0.14em] text-studio-muted">
                Publisher
              </dt>
              <dd className="text-studio-ink">R&amp;R Games</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={game.href}
            className="inline-flex items-center gap-2 bg-studio-ink px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0b0b0a] transition-colors hover:bg-archive-ochre"
          >
            <span>Explore Game Page</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href={`${game.href}#early-access`}
            className="inline-flex items-center gap-1.5 border border-studio-rule px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-studio-ink transition-colors hover:border-studio-brass hover:text-studio-brass"
          >
            <span>Early Release List</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
