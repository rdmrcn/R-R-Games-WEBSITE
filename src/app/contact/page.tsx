import React from "react";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactSection } from "@/components/studio/ContactSection";
import { StudioSocialLinksSection } from "@/components/studio/StudioSocialLinksSection";

export const metadata: Metadata = {
  title: "Contact & Social Links",
  description:
    "Contact R&R Games for business, publishing, press, and automation collaborations, and connect with our official YouTube, Twitter/X, Discord, TikTok, and Steam Community channels.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-corp-bg text-corp-ink">
      {/* Dedicated Contact Page Hero Header */}
      <section className="border-b border-corp-border bg-corp-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-10">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-corp-silver">
            <Mail className="h-3.5 w-3.5" />
            <span>R&amp;R Games // Contact &amp; Community</span>
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-corp-ink sm:text-5xl">
            Get in Touch With R&amp;R Games
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-corp-muted sm:text-base">
            Reach our team for game publishing, press coverage, business
            partnerships, and custom automation projects—or follow R&amp;R Games
            across our official social and community channels below.
          </p>
        </div>
      </section>

      {/* Studio Business / Press / Collaboration Inquiries */}
      <ContactSection showPageLink={false} />

      {/* Dedicated Studio Social Links: YouTube, Twitter/X, Discord, TikTok, Steam Community */}
      <StudioSocialLinksSection />
    </div>
  );
}
