import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How R&R Games collects, stores, and protects email addresses submitted for Backrooms: Lost In Time early-release notifications.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <Link
        href="/games/backrooms-lost-in-time#early-access"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-studio-muted hover:text-studio-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Backrooms: Lost In Time</span>
      </Link>

      <div className="mt-10 border-b border-studio-rule pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-studio-brass">
          R&amp;R Games Legal Notice
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-studio-ink sm:text-4xl">
          Privacy Policy
        </h1>
      </div>

      <div className="mt-10 divide-y divide-studio-rule text-sm leading-relaxed text-studio-muted">
        <section className="space-y-2.5 pb-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-studio-ink">
            01 / Information We Collect
          </h2>
          <p>
            When you sign up for the{" "}
            <strong className="font-medium text-studio-ink">
              Backrooms: Lost In Time
            </strong>{" "}
            Early Release Research List, we collect only the email address you
            voluntarily provide, the registration timestamp, your explicit
            consent status, and basic anti-abuse rate-limiting metadata (a
            hashed network identifier used solely to prevent automated spam).
          </p>
        </section>

        <section className="space-y-2.5 py-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-studio-ink">
            02 / How We Use Your Email
          </h2>
          <p>
            Your email address is used solely to send{" "}
            <strong className="font-medium text-studio-ink">
              Backrooms: Lost In Time
            </strong>{" "}
            early-release notifications, major development announcements, and
            invitations if you are selected for an early-access opportunity.
            Signing up provides a chance to receive early access and does not
            guarantee automatic access.
          </p>
          <p>
            We never sell, rent, or trade subscriber email addresses to third
            parties.
          </p>
        </section>

        <section className="space-y-2.5 py-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-studio-ink">
            03 / Data Storage &amp; Security
          </h2>
          <p>
            Subscriber records are stored in a private PostgreSQL database
            hosted via Supabase with Row Level Security enabled. Public read
            access to subscriber records is disabled, and server credentials are
            never exposed in browser code.
          </p>
        </section>

        <section className="space-y-2.5 py-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-studio-ink">
            04 / Unsubscribing &amp; Data Removal
          </h2>
          <p>
            You may opt out of notifications at any time via our{" "}
            <Link
              href="/unsubscribe"
              className="text-studio-ink underline decoration-studio-brass underline-offset-4 hover:text-studio-brass"
            >
              Unsubscribe page
            </Link>{" "}
            or by using the unsubscribe link included in any future announcement
            email.
          </p>
        </section>

        <section className="space-y-2.5 pt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-studio-ink">
            05 / Contact
          </h2>
          <p>
            For privacy or data removal inquiries, refer to the{" "}
            <Link
              href="/#contact"
              className="text-studio-ink underline decoration-studio-brass underline-offset-4 hover:text-studio-brass"
            >
              R&amp;R Games Contact section
            </Link>
            {SITE_CONFIG.contactEmail ? (
              <>
                {" "}
                or write to{" "}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-studio-ink underline decoration-studio-brass underline-offset-4"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                .
              </>
            ) : (
              "."
            )}
          </p>
        </section>
      </div>
    </div>
  );
}
