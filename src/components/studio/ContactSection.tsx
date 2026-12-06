"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { trackEvent } from "@/lib/analytics/client";

const INQUIRY_LANES = [
  {
    code: "01",
    title: "Publishing & Partnerships",
    description:
      "Platform partnerships, distribution discussions, festival showcases, and strategic collaborations.",
  },
  {
    code: "02",
    title: "Press & Media",
    description:
      "Media coverage requests, official press assets, studio interviews, and showcase inquiries.",
  },
  {
    code: "03",
    title: "Business & Automation",
    description:
      "General studio correspondence, game collaborations, and custom automation project inquiries.",
  },
];

export function ContactSection({
  showPageLink = true,
}: {
  showPageLink?: boolean;
}) {
  const contactEmail = SITE_CONFIG.contactEmail;

  return (
    <section id="contact" className="scroll-mt-20 bg-corp-bg py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        {/* Clean Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-corp-silver">
            Contact R&amp;R Games
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
            Business, Press &amp; Collaborations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
            Connect with R&amp;R Games for publishing inquiries, media requests,
            game development, and automation collaborations.
          </p>
        </div>

        {/* Symmetric 3-Column Inquiry Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {INQUIRY_LANES.map((lane) => (
            <div
              key={lane.code}
              className="border border-corp-border bg-corp-surface p-6"
            >
              <span className="font-mono text-[11px] tracking-[0.18em] text-corp-silver">
                {lane.code}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold text-corp-ink">
                {lane.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-corp-muted">
                {lane.description}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Centered Studio Contact Strip */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border border-corp-border bg-corp-surface px-6 py-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
              Official Studio Contact Email
            </p>
            {contactEmail ? (
              <a
                href={`mailto:${contactEmail}`}
                onClick={() =>
                  trackEvent("contact_click", { source: "contact_email" })
                }
                className="mt-1 inline-block font-mono text-base text-corp-ink underline decoration-corp-silver/70 underline-offset-4 hover:text-white"
              >
                {contactEmail}
              </a>
            ) : (
              <p className="mt-1 font-mono text-sm text-corp-ink">
                Official business contact email &mdash; coming soon
              </p>
            )}
          </div>
          <div className="flex flex-col items-center gap-3 sm:items-end">
            <p className="max-w-md text-xs leading-relaxed text-corp-muted sm:text-right">
              Our dedicated corporate contact address will be published here
              once finalized.
            </p>
            {showPageLink && (
              <Link
                href="/contact"
                onClick={() =>
                  trackEvent("contact_click", { source: "home_contact_page_cta" })
                }
                className="inline-flex items-center gap-2 border border-corp-navy-accent bg-corp-navy px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-corp-silver hover:bg-corp-navy-accent"
              >
                <span>Open Contact &amp; Social Links Page</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
