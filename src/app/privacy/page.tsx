import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How R&R Games handles early-release email registrations and privacy-safe website analytics.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-corp-muted hover:text-corp-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to R&amp;R Games</span>
      </Link>

      <div className="mt-10 border-b border-corp-border pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-corp-silver">
          R&amp;R Games Legal Notice
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
          Privacy Policy
        </h1>
      </div>

      <div className="mt-10 divide-y divide-corp-border text-sm leading-relaxed text-corp-muted">
        <section className="space-y-2.5 pb-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-corp-ink">
            01 / Early-Release Email Registration
          </h2>
          <p>
            When you sign up for the{" "}
            <strong className="font-medium text-corp-ink">
              Backrooms: Lost In Time
            </strong>{" "}
            Early Access Notify list, we store only the email address you submit,
            the registration timestamp, your explicit consent record, and a
            hashed rate-limiting identifier used to block spam.
          </p>
          <p>
            Your email is used solely for release announcements, development
            updates, and potential early-access invitations. We never sell or
            rent subscriber emails.
          </p>
        </section>

        <section className="space-y-2.5 py-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-corp-ink">
            02 / Privacy-Safe Website Analytics
          </h2>
          <p>
            Only when you grant consent via the site&apos;s privacy banner,
            R&amp;R Games collects aggregated traffic metrics (pages viewed,
            session duration, referral/UTM source, coarse country/region, device
            category, and key button interactions) through Vercel Web Analytics
            and our private first-party analytics store.
          </p>
          <p>
            We do not store raw visitor IP addresses in analytics tables, do not
            display subscriber emails in analytics charts, and do not share
            analytics with third-party ad networks.
          </p>
        </section>

        <section className="space-y-2.5 py-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-corp-ink">
            03 / Data Security
          </h2>
          <p>
            Subscriber and analytics records are stored in private PostgreSQL
            tables protected by Row Level Security. Public database access is
            strictly disabled, and developer dashboards require administrator
            authentication.
          </p>
        </section>

        <section className="space-y-2.5 py-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-corp-ink">
            04 / Unsubscribing &amp; Opting Out
          </h2>
          <p>
            You may opt out of email updates at any time on our{" "}
            <Link
              href="/unsubscribe"
              className="text-corp-ink underline decoration-corp-silver underline-offset-4 hover:text-white"
            >
              Unsubscribe page
            </Link>
            , or decline analytics cookies directly in the privacy prompt.
          </p>
        </section>

        <section className="space-y-2.5 pt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-corp-ink">
            05 / Contact
          </h2>
          <p>
            For privacy or data removal inquiries, please visit the{" "}
            <Link
              href="/#contact"
              className="text-corp-ink underline decoration-corp-silver underline-offset-4 hover:text-white"
            >
              R&amp;R Games Contact section
            </Link>
            {SITE_CONFIG.contactEmail ? (
              <>
                {" "}
                or write to{" "}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-corp-ink underline decoration-corp-silver underline-offset-4"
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
