import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { TikTokIcon } from "@/components/icons/BrandIcons";

const INQUIRY_LANES = [
  {
    code: "01",
    title: "Publishing & Partnerships",
    description:
      "Distribution, platform partnerships, festival showcases, and strategic collaborations.",
  },
  {
    code: "02",
    title: "Press & Media",
    description:
      "Coverage requests, press assets, studio interviews, and Backrooms: Lost In Time showcase inquiries.",
  },
  {
    code: "03",
    title: "General Inquiries",
    description:
      "Business communication, community inquiries, and studio correspondence.",
  },
];

export function ContactSection() {
  const contactEmail = SITE_CONFIG.contactEmail;

  return (
    <section id="contact" className="bg-studio-bg py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Studio Contact Info */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-studio-brass">
              04 / Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-studio-ink sm:text-4xl">
              Business &amp; Press Inquiries
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-studio-muted sm:text-[15px]">
              For publishing discussions, collaborations, and media requests,
              reach R&amp;R Games through our official contact desk.
            </p>

            <div className="mt-8 border-y border-studio-rule py-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-studio-muted">
                Official Studio Email
              </p>
              {contactEmail ? (
                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-2 inline-block font-mono text-base text-studio-ink underline decoration-studio-brass/70 underline-offset-4 hover:text-studio-brass"
                >
                  {contactEmail}
                </a>
              ) : (
                <div className="mt-2 space-y-1">
                  <p className="font-mono text-sm text-studio-ink">
                    Official contact email &mdash; coming soon
                  </p>
                  <p className="text-xs leading-relaxed text-studio-muted">
                    Our dedicated business and press address will be published
                    here once finalized.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6">
              <a
                href={SITE_CONFIG.social.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-studio-rule bg-studio-surface px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-studio-ink transition-colors hover:border-studio-brass hover:text-studio-brass"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
                <span>TikTok / {SITE_CONFIG.social.tiktok.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right Inquiry Directory */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-studio-rule border-y border-studio-rule">
              {INQUIRY_LANES.map((lane) => (
                <div
                  key={lane.code}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs text-studio-brass sm:col-span-1">
                    {lane.code}
                  </span>
                  <h3 className="text-base font-semibold text-studio-ink sm:col-span-4">
                    {lane.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-studio-muted sm:col-span-7">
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
