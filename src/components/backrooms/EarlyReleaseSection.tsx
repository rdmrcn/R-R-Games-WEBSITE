"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SteamLogo, TikTokIcon } from "@/components/icons/BrandIcons";

interface EarlyReleaseSectionProps {
  isDatabaseConfigured: boolean;
  steamStoreUrl?: string | null;
}

const CLIENT_EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export function EarlyReleaseSection({
  isDatabaseConfigured,
  steamStoreUrl = SITE_CONFIG.backrooms.steamStoreUrl,
}: EarlyReleaseSectionProps) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState<string>("");
  const mountedAtRef = useRef<number>(Date.now());

  const resolvedSteamUrl = steamStoreUrl?.trim() || null;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    const trimmedEmail = email.trim();
    if (!CLIENT_EMAIL_REGEX.test(trimmedEmail)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (!consent) {
      setStatus("error");
      setFeedback(
        "Please check the consent box to join the early-release notification list."
      );
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          consent,
          company: honeypot,
          startedAt: mountedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Unable to complete registration. Please try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "You're on the research list for Backrooms: Lost In Time."
      );
      setEmail("");
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting your email. Please try again."
      );
    }
  }

  return (
    <section
      id="early-access"
      className="bg-archive-ivory py-20 text-archive-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        {/* Official Printed M.E.G. Expedition Enrollment Form */}
        <div className="border-2 border-archive-ink bg-archive-paper">
          {/* Heavy Charcoal Top Registry Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-archive-ink px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-archive-paper">
            <span>FORM MEG-07-R // RESEARCH LIST ENROLLMENT</span>
            <span className="text-archive-ochre">BACKROOMS: LOST IN TIME</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Dispatch Brief */}
            <div className="border-b border-archive-rule p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r flex flex-col justify-between gap-8">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-archive-olive">
                  EARLY RELEASE NOTIFICATION
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-archive-ink sm:text-4xl">
                  JOIN THE M.E.G. RESEARCH LIST
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-archive-ink-soft sm:text-[15px]">
                  Register your email to receive{" "}
                  <strong className="font-semibold text-archive-ink">
                    Backrooms: Lost In Time
                  </strong>{" "}
                  early-release notifications, development updates and a chance
                  to gain early access.
                </p>

                <div className="mt-6 border-l-2 border-archive-amber bg-archive-ivory p-4 text-xs leading-relaxed text-archive-ink-soft">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-archive-amber">
                    Eligibility Notice
                  </p>
                  <p className="mt-1.5">
                    Signing up provides a{" "}
                    <strong className="text-archive-ink">
                      chance to gain an early-access opportunity
                    </strong>
                    , not an automatic or guaranteed invitation. You may
                    unsubscribe at any time.
                  </p>
                </div>
              </div>

              <div className="border-t border-archive-rule pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-archive-grey">
                  Official Project Channel
                </p>
                <a
                  href={SITE_CONFIG.social.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-2 border border-archive-ink/30 bg-archive-ivory px-3.5 py-2 font-mono text-xs text-archive-ink transition-colors hover:border-archive-ink hover:bg-archive-ink hover:text-archive-paper"
                >
                  <TikTokIcon className="h-3.5 w-3.5" />
                  <span>TikTok / {SITE_CONFIG.social.tiktok.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </div>
            </div>

            {/* Right Registration Desk */}
            <div className="p-6 sm:p-10 lg:col-span-7 bg-archive-ivory">
              {/* Coherent Side-by-Side Steam & Email Dispatch Strip */}
              <div className="mb-6 grid grid-cols-1 divide-y divide-archive-rule border border-archive-ink/30 bg-archive-paper sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {/* Steam Platform Cell (Clickable Wishlist CTA when URL is supplied) */}
                {resolvedSteamUrl ? (
                  <a
                    href={resolvedSteamUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-archive-ink hover:text-archive-paper"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-archive-ink/25 bg-archive-ivory text-archive-ink transition-colors group-hover:border-archive-ochre/60 group-hover:bg-archive-dark group-hover:text-archive-ochre">
                        <SteamLogo className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-archive-olive group-hover:text-archive-ochre">
                          Steam Release
                        </p>
                        <p className="mt-1 truncate text-xs font-semibold text-archive-ink group-hover:text-archive-paper">
                          Wishlist on Steam
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-archive-grey group-hover:text-archive-ochre" />
                  </a>
                ) : (
                  <div
                    className="flex items-center gap-3 px-4 py-3.5"
                    aria-label="Planned for Steam — official store page coming soon"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-archive-ink/25 bg-archive-ivory text-archive-ink">
                      <SteamLogo className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-archive-olive">
                        Planned for Steam
                      </p>
                      <p className="mt-1 truncate text-xs font-medium text-archive-ink-soft">
                        Store Page Coming Soon
                      </p>
                    </div>
                  </div>
                )}

                {/* Email Notification Cell */}
                <div className="flex items-center gap-3 px-4 py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-archive-ink/25 bg-archive-ivory text-archive-ink">
                    <Mail className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-archive-amber">
                      Email Dispatch
                    </p>
                    <p className="mt-1 truncate text-xs font-medium text-archive-ink">
                      Early Release &amp; Updates
                    </p>
                  </div>
                </div>
              </div>

              {!isDatabaseConfigured && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 border border-archive-amber/50 bg-archive-paper p-4 text-xs leading-relaxed text-archive-ink"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-archive-amber" />
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-archive-amber">
                      Registration Opening Soon
                    </p>
                    <p className="mt-1 text-archive-ink-soft">
                      The early-release mailing database is currently being
                      connected. Submissions are not being stored yet&mdash;please
                      check back shortly once live registration opens.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="waitlist-company">Company</label>
                  <input
                    id="waitlist-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="waitlist-email"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-archive-ink"
                  >
                    Email Address
                  </label>
                  <div className="relative mt-2">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-archive-grey"
                    />
                    <input
                      id="waitlist-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === "loading"}
                      className="w-full border border-archive-ink/35 bg-white py-3.5 pl-10 pr-4 text-sm text-archive-ink placeholder:text-archive-grey/70 transition-colors focus:border-archive-ink focus:outline-none disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="waitlist-consent"
                    name="consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    disabled={status === "loading"}
                    className="mt-1 h-4 w-4 accent-[#1a1916]"
                  />
                  <label
                    htmlFor="waitlist-consent"
                    className="text-xs leading-relaxed text-archive-ink-soft"
                  >
                    I consent to R&amp;R Games storing my email address to send{" "}
                    <strong className="font-medium text-archive-ink">
                      Backrooms: Lost In Time
                    </strong>{" "}
                    early-release notifications, development updates, and
                    potential early-access invitations in accordance with the{" "}
                    <Link
                      href="/privacy"
                      className="font-medium text-archive-ink underline decoration-archive-amber underline-offset-2 hover:text-archive-amber"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 bg-archive-ink px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-archive-paper transition-colors hover:bg-archive-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-archive-ink focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>RECORDING ENTRY...</span>
                    </>
                  ) : (
                    <span>JOIN THE RESEARCH LIST</span>
                  )}
                </button>

                {status === "success" && feedback && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 border border-archive-olive bg-archive-paper p-3.5 text-xs leading-relaxed text-archive-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-archive-olive" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === "error" && feedback && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 border border-red-800/40 bg-red-50 p-3.5 text-xs leading-relaxed text-red-950"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                    <span>{feedback}</span>
                  </div>
                )}

                {/* Small Privacy & Consent Notice Below the Form */}
                <div className="space-y-2 border-t border-archive-rule pt-4">
                  <p className="text-[11px] leading-relaxed text-archive-grey">
                    Privacy &amp; consent notice: Your email is stored privately
                    for Backrooms: Lost In Time updates and release alerts only,
                    never sold or shared with third parties, and you can opt out
                    at any time.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-archive-grey">
                    <span>Steam PC Release &middot; M.E.G. Dispatch</span>
                    <div className="flex items-center gap-5">
                      <Link
                        href="/privacy"
                        className="underline underline-offset-2 hover:text-archive-ink"
                      >
                        Privacy Policy
                      </Link>
                      <Link
                        href="/unsubscribe"
                        className="underline underline-offset-2 hover:text-archive-ink"
                      >
                        Unsubscribe
                      </Link>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
