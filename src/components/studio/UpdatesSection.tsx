import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_UPDATES } from "@/data/updates";

export function UpdatesSection() {
  return (
    <section
      id="news"
      className="border-b border-corp-border bg-corp-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
              News
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
              Studio Announcements
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-md md:justify-self-end text-sm text-corp-muted">
            Official studio updates, release announcements, and development
            notes from R&amp;R Games.
          </p>
        </div>

        <div className="mt-12 divide-y divide-corp-border border-y border-corp-border">
          {STUDIO_UPDATES.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-corp-surface/60 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="flex items-center gap-3 md:col-span-3 md:flex-col md:items-start md:gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-corp-silver">
                  {item.dateLabel}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-corp-muted">
                  {item.category}
                </span>
              </div>

              <div className="md:col-span-6">
                <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-corp-ink sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-corp-muted">
                  {item.summary}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                {item.href && item.ctaLabel && (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-corp-ink underline decoration-corp-navy-accent underline-offset-4 transition-colors hover:text-corp-silver hover:decoration-corp-silver"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
