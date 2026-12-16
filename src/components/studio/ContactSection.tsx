"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SiteSocialLinks } from "@/components/layout/SiteSocialLinks";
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
    <section
      id="contact"
      className="scroll-mt-20 bg-[#0a0c11] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.09] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-corp-silver">
              06 // Contact &amp; Community
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Work With R&amp;R Games
            </h2>
          </div>

          {showPageLink && (
            <Link
              href="/contact"
              onClick={() =>
                trackEvent("contact_click", { source: "home_contact_page_cta" })
              }
              className="group inline-flex items-center gap-2.5 border border-white/20 bg-white/[0.04] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#090b0f]"
            >
              <span>Contact &amp; Social Links</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>

        {/* Clean Hairline-Separated 3-Column Inquiry Directory */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] border-b border-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
          {INQUIRY_LANES.map((lane) => (
            <div key={lane.code} className="py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-corp-silver">
                {lane.code}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                {lane.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-corp-muted">
                {lane.description}
              </p>
            </div>
          ))}
        </div>

        {/* Minimal Executive Contact Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 border border-white/[0.09] bg-[#10131a] px-6 py-6 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-corp-muted">
              Official Studio Contact Email
            </p>
            {contactEmail ? (
              <a
                href={`mailto:${contactEmail}`}
                onClick={() =>
                  trackEvent("contact_click", { source: "contact_email" })
                }
                className="mt-1.5 inline-block font-mono text-base text-white underline decoration-corp-silver/70 underline-offset-4 hover:text-[#f3de8a]"
              >
                {contactEmail}
              </a>
            ) : (
              <p className="mt-1.5 font-mono text-sm text-white">
                Official business contact email &mdash; coming soon
              </p>
            )}
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-corp-muted">
              Official Channels
            </p>
            <SiteSocialLinks
              className="mt-2 flex items-center gap-0.5"
              source="studio_contact_social_row"
            />
          </div>
          <p className="max-w-md text-xs leading-relaxed text-corp-muted lg:text-right">
            Our dedicated corporate contact address will be published here once
            finalized. Follow our official social channels on the{" "}
            <Link
              href="/contact#social-links"
              className="text-corp-silver underline underline-offset-2 hover:text-white"
            >
              Contact &amp; Social Links
            </Link>{" "}
            page.
          </p>
        </div>
      </div>
    </section>
  );
}
