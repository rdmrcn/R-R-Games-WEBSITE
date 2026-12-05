import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_UPDATES } from "@/data/updates";

export function UpdatesSection() {
  return (
    <section
      id="updates"
      className="border-b border-studio-rule bg-studio-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-studio-brass">
              03 / News &amp; Updates
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-studio-ink sm:text-4xl">
              Studio Dispatches
            </h2>
          </div>
          <p className="md:col-span-6 md:max-w-md md:justify-self-end text-sm text-studio-muted">
            Announcements, development notes, and official channels from
            R&amp;R Games.
          </p>
        </div>

        {/* Editorial Horizontal Index List (Not 3 Generic Cards) */}
        <div className="mt-12 divide-y divide-studio-rule border-y border-studio-rule">
          {STUDIO_UPDATES.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-white/[0.015] md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="flex items-center gap-3 md:col-span-3 md:flex-col md:items-start md:gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-studio-brass">
                  {item.dateLabel}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-studio-muted">
                  {item.category}
                </span>
              </div>

              <div className="md:col-span-6">
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-studio-ink sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-studio-muted">
                  {item.summary}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                {item.href && item.ctaLabel &&
                  (item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-studio-ink underline decoration-studio-rule underline-offset-4 transition-colors hover:text-studio-brass hover:decoration-studio-brass"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-studio-ink underline decoration-studio-rule underline-offset-4 transition-colors hover:text-studio-brass hover:decoration-studio-brass"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
