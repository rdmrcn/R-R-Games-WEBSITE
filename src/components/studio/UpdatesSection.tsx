import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_UPDATES } from "@/data/updates";

export function UpdatesSection() {
  return (
    <section
      id="news"
      className="scroll-mt-20 border-b border-corp-border bg-corp-bg py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-corp-silver">
            News &amp; Dispatches
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
            Studio Announcements
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-corp-muted">
            Official updates, release milestones, and development announcements
            from R&amp;R Games.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STUDIO_UPDATES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border border-corp-border bg-corp-surface p-6 transition-colors hover:border-corp-silver/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-corp-silver">{item.category}</span>
                  <span className="text-corp-muted">{item.dateLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.015em] text-corp-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-corp-muted">
                  {item.summary}
                </p>
              </div>

              {item.href && item.ctaLabel && (
                <div className="mt-6 border-t border-corp-border pt-4">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-corp-ink transition-colors hover:text-[#f3de8a]"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
