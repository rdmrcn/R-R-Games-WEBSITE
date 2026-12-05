"use client";

import React from "react";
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
      "Media coverage requests, press assets, studio interviews, and showcase inquiries.",
  },
  {
    code: "03",
    title: "Business & Collaboration",
    description:
      "General studio correspondence, business development, and creative collaborations.",
  },
];

export function ContactSection() {
  const contactEmail = SITE_CONFIG.contactEmail;

  return (
    <section id="contact" className="bg-corp-surface py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Studio Contact Info */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
              Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
              Business, Press &amp; Collaborations
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-corp-muted sm:text-[15px]">
              Connect with R&amp;R Games for publishing inquiries, media
              requests, and professional studio collaborations.
            </p>

            <div className="mt-8 border border-corp-border bg-corp-navy/35 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                Official Studio Contact Email
              </p>
              {contactEmail ? (
                <a
                  href={`mailto:${contactEmail}`}
                  onClick={() =>
                    trackEvent("contact_click", { source: "contact_email" })
                  }
                  className="mt-2 inline-block font-mono text-base text-corp-ink underline decoration-corp-silver/70 underline-offset-4 hover:text-white"
                >
                  {contactEmail}
                </a>
              ) : (
                <div className="mt-2 space-y-1.5">
                  <p className="font-mono text-sm text-corp-ink">
                    Official business contact email &mdash; coming soon
                  </p>
                  <p className="text-xs leading-relaxed text-corp-muted">
                    Our dedicated corporate contact address will be published
                    here once finalized.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Inquiry Directory */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-corp-border border-y border-corp-border">
              {INQUIRY_LANES.map((lane) => (
                <div
                  key={lane.code}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs text-corp-silver sm:col-span-1">
                    {lane.code}
                  </span>
                  <h3 className="font-display text-base font-semibold text-corp-ink sm:col-span-4">
                    {lane.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-corp-muted sm:col-span-7">
                    {lane.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
