import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calendar } from "lucide-react";
import { STUDIO_NEWS_POSTS } from "@/data/updates";
import { SteamLogo } from "@/components/icons/BrandIcons";

export function UpdatesSection() {
  const latestPost = STUDIO_NEWS_POSTS[0];

  return (
    <section
      id="news"
      className="scroll-mt-20 border-b border-white/[0.07] bg-[#0f1218] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.09] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-corp-silver">
              05 // Studio News &amp; Updates
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Latest Dispatches
            </h2>
          </div>

          <Link
            href="/news"
            className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-corp-silver transition-colors hover:text-white"
          >
            <span>Open Full News Hub</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {latestPost && (
          <article className="mt-10 grid grid-cols-1 overflow-hidden border border-white/[0.09] bg-[#0a0c11] lg:grid-cols-12">
            {/* Editorial Cover Thumbnail */}
            <Link
              href="/news"
              className="group relative block aspect-[16/10] w-full overflow-hidden bg-black lg:col-span-5 lg:aspect-auto lg:min-h-[300px]"
            >
              <Image
                src={latestPost.coverImage}
                alt={latestPost.coverAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0a0c11]/70 via-transparent to-transparent"
              />
            </Link>

            {/* Clean Editorial News Copy */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-1.5 border border-white/15 bg-white/[0.05] px-2.5 py-1 text-white">
                    <SteamLogo className="h-3.5 w-3.5" />
                    <span>{latestPost.badge}</span>
                  </span>
                  {latestPost.approximateRelease && (
                    <span className="inline-flex items-center gap-1.5 text-[#f3de8a]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>
                        Approximate Release: {latestPost.approximateRelease}
                      </span>
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                  {latestPost.title}
                </h3>
                <p className="mt-3 text-base font-medium text-corp-ink">
                  {latestPost.lead}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
                  {latestPost.body[0]}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-6">
                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#090b0f] transition-colors hover:bg-corp-silver"
                >
                  <span>Read Full Update</span>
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
