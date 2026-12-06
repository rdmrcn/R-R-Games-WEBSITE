import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar } from "lucide-react";
import { STUDIO_NEWS_POSTS } from "@/data/updates";
import { SteamLogo } from "@/components/icons/BrandIcons";

export function UpdatesSection() {
  const latestPost = STUDIO_NEWS_POSTS[0];

  return (
    <section
      id="news"
      className="scroll-mt-20 border-b border-corp-border bg-corp-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-corp-silver">
            Latest Studio News
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
            News &amp; Development Updates
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-corp-muted">
            Follow our dedicated Steam-style News Hub for official announcements
            and Early Access milestones.
          </p>
        </div>

        {latestPost && (
          <article className="mx-auto mt-10 max-w-4xl border border-corp-border bg-corp-bg">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-corp-border bg-[#141821] px-6 py-3 font-mono text-[10px] uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-2 text-corp-silver">
                <SteamLogo className="h-3.5 w-3.5" />
                <span>{latestPost.badge}</span>
              </span>
              {latestPost.approximateRelease && (
                <span className="inline-flex items-center gap-1.5 text-[#f3de8a]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Approximate Release: {latestPost.approximateRelease}</span>
                </span>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-white sm:text-2xl">
                {latestPost.title}
              </h3>
              <p className="mt-2.5 text-sm font-medium text-corp-ink sm:text-base">
                {latestPost.lead}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-corp-muted">
                {latestPost.body[0]}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-corp-border pt-5">
                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 border border-corp-navy-accent bg-corp-navy px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-corp-silver hover:bg-corp-navy-accent"
                >
                  <span>Open News &amp; Updates Tab</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href={latestPost.href}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-corp-silver transition-colors hover:text-[#f3de8a]"
                >
                  <span>{latestPost.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
