"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Newspaper } from "lucide-react";
import {
  STUDIO_NEWS_POSTS,
  type NewsCategory,
} from "@/data/updates";
import { SteamLogo } from "@/components/icons/BrandIcons";
import { trackEvent } from "@/lib/analytics/client";

const FILTER_TABS: readonly ("All" | NewsCategory)[] = [
  "All",
  "Early Access",
  "Development",
  "Studio",
];

export function NewsHubClient() {
  const [activeFilter, setActiveFilter] = useState<"All" | NewsCategory>("All");

  const filteredPosts =
    activeFilter === "All"
      ? STUDIO_NEWS_POSTS
      : STUDIO_NEWS_POSTS.filter((post) => post.category === activeFilter);

  return (
    <div className="bg-corp-bg text-corp-ink">
      {/* Steam-Style News Hub Header */}
      <section className="border-b border-corp-border bg-corp-surface py-14 sm:py-20">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
                <Newspaper className="h-3.5 w-3.5" />
                <span>R&amp;R Games // News &amp; Updates Hub</span>
              </p>
              <h1 className="mt-2.5 font-display text-3xl font-bold tracking-[-0.03em] text-corp-ink sm:text-5xl">
                News &amp; Development Updates
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-corp-muted sm:text-[15px]">
                Official announcements, Early Access milestones, and studio
                patch dispatches from R&amp;R Games. Newest announcements always
                appear at the top.
              </p>
            </div>

            <div className="shrink-0 border border-corp-border bg-corp-bg px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-corp-muted">Published Posts: </span>
              <span className="font-semibold text-corp-ink">
                {STUDIO_NEWS_POSTS.length}
              </span>
            </div>
          </div>

          {/* Steam-Style Filter Tab Strip */}
          <div
            role="tablist"
            aria-label="Filter studio news"
            className="mt-8 flex flex-wrap gap-2 border-t border-corp-border pt-6"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "border border-corp-silver bg-corp-navy text-white font-semibold"
                      : "border border-corp-border bg-corp-bg text-corp-muted hover:border-corp-silver/60 hover:text-corp-ink"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Steam-Style Vertical News Feed (Newest Stacked on Top) */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-10">
          {filteredPosts.length === 0 ? (
            <div className="border border-corp-border bg-corp-surface p-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-corp-muted">
                No announcements posted under &ldquo;{activeFilter}&rdquo; yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("All")}
                className="mt-4 border border-corp-navy-accent bg-corp-navy px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-corp-ink hover:border-corp-silver"
              >
                Show All News
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredPosts.map((post, index) => (
                <article
                  key={post.id}
                  className="overflow-hidden border border-corp-border bg-corp-surface shadow-xl shadow-black/30"
                >
                  {/* Top Steam-Style Meta Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-corp-border bg-[#141821] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] sm:px-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="border border-corp-navy-accent bg-corp-navy px-2.5 py-0.5 font-semibold text-white">
                        {post.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-corp-silver">
                        <SteamLogo className="h-3.5 w-3.5" />
                        <span>{post.gameTag}</span>
                      </span>
                    </div>
                    <span className="text-corp-muted">
                      POST #{String(STUDIO_NEWS_POSTS.length - index).padStart(2, "0")}{" "}
                      &middot; {post.dateLabel}
                    </span>
                  </div>

                  {/* Cover Image Banner */}
                  <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-corp-border bg-black sm:aspect-[21/8]">
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1120px) 100vw, 1120px"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#191d26] via-[#191d26]/30 to-transparent"
                    />
                    {post.approximateRelease && (
                      <div className="absolute bottom-4 left-5 sm:left-7">
                        <span className="inline-flex items-center gap-2 border border-[#e5cd77]/60 bg-[#111318]/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3de8a]">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>
                            Approximate Release: {post.approximateRelease}
                          </span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Steam-Style Article Body + Key Facts Sidebar */}
                  <div className="grid grid-cols-1 divide-y divide-corp-border lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                    <div className="p-6 sm:p-8 lg:col-span-8">
                      <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                        {post.title}
                      </h2>

                      <p className="mt-3 text-base font-medium leading-relaxed text-corp-ink sm:text-lg">
                        {post.lead}
                      </p>

                      <div className="mt-5 space-y-4 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
                        {post.body.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    <aside className="flex flex-col justify-between gap-6 bg-corp-bg/50 p-6 sm:p-8 lg:col-span-4">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-corp-silver">
                          Update Summary
                        </p>
                        <ul className="mt-4 space-y-3 text-xs leading-relaxed text-corp-muted sm:text-sm">
                          {post.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#e5cd77]"
                              />
                              <span className="text-corp-ink/90">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5 border-t border-corp-border pt-5">
                        <Link
                          href={post.href}
                          onClick={() =>
                            trackEvent("backrooms_card_click", {
                              source: "news_hub_article",
                            })
                          }
                          className="inline-flex w-full items-center justify-center gap-2 border border-corp-navy-accent bg-corp-navy px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-corp-silver hover:bg-corp-navy-accent"
                        >
                          <span>{post.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <Link
                          href="/games/backrooms-lost-in-time#early-access"
                          className="inline-flex w-full items-center justify-center gap-2 border border-corp-border bg-corp-bg px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-corp-silver transition-colors hover:border-corp-silver hover:text-white"
                        >
                          <span>Register for Early Access Notify</span>
                        </Link>
                      </div>
                    </aside>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
