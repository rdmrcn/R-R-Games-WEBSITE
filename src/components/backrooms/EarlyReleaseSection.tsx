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
import { SteamLogo } from "@/components/icons/BrandIcons";
import { trackEvent } from "@/lib/analytics/client";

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
  const startedTrackedRef = useRef<boolean>(false);

  const resolvedSteamUrl = steamStoreUrl?.trim() || null;

  function handleEmailFocus() {
    if (!startedTrackedRef.current) {
      startedTrackedRef.current = true;
      trackEvent("email_signup_start", { game: "backrooms-lost-in-time" });
    }
  }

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
      trackEvent("email_signup_complete", { game: "backrooms-lost-in-time" });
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
      className="border-b border-blit-rule bg-blit-ivory py-20 text-blit-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        <div className="border-2 border-blit-ink bg-blit-paper">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-blit-ink px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-blit-ivory">
            <span>FORM MEG-07-R // RESEARCH LIST ENROLLMENT</span>
            <span className="text-blit-yellow">BACKROOMS: LOST IN TIME</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Dispatch Brief */}
            <div className="border-b border-blit-rule p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r flex flex-col justify-between gap-8">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-blit-blue">
                  EARLY RELEASE NOTIFICATION
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-blit-ink sm:text-4xl">
                  JOIN THE M.E.G. RESEARCH LIST
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-blit-ink-soft sm:text-[15px]">
                  Register your email address to receive{" "}
                  <strong className="font-semibold text-blit-ink">
                    Backrooms: Lost In Time
                  </strong>{" "}
                  early-release notifications, development updates and a chance
                  to get early access.
                </p>

                <div className="mt-6 border-l-2 border-blit-amber bg-white p-4 text-xs leading-relaxed text-blit-ink-soft">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blit-amber">
                    Eligibility Notice
                  </p>
                  <p className="mt-1.5">
                    Signing up provides a{" "}
                    <strong className="text-blit-ink">
                      chance to receive an early-access opportunity
                    </strong>
                    , not an automatic or guaranteed invitation. You may
                    unsubscribe at any time.
                  </p>
                </div>
              </div>

              <p className="border-t border-blit-rule pt-5 text-xs leading-relaxed text-blit-grey">
                Stay informed about development progress, release announcements
                and potential early-access opportunities.
              </p>
            </div>

            {/* Right Registration Desk */}
            <div className="p-6 sm:p-10 lg:col-span-7 bg-white">
              {/* Cohesive Side-by-Side Steam & Email Strip */}
              <div className="mb-6 grid grid-cols-1 divide-y divide-blit-rule border border-blit-ink/30 bg-blit-ivory sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {resolvedSteamUrl ? (
                  <a
                    href={resolvedSteamUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("steam_wishlist_click", {
                        source: "early_access_strip",
                      })
                    }
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-blit-ink hover:text-blit-ivory"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-blit-ink/25 bg-white text-blit-ink transition-colors group-hover:border-blit-yellow/60 group-hover:bg-blit-black group-hover:text-blit-yellow">
                        <SteamLogo className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blit-blue group-hover:text-blit-yellow">
                          Steam Release
                        </p>
                        <p className="mt-1 truncate text-xs font-semibold text-blit-ink group-hover:text-white">
                          Wishlist on Steam
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-blit-grey group-hover:text-blit-yellow" />
                  </a>
                ) : (
                  <div
                    className="flex items-center gap-3 px-4 py-3.5"
                    aria-label="Planned for Steam — will be released soon"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-blit-ink/25 bg-white text-blit-ink">
                      <SteamLogo className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blit-blue">
                        Upcoming Steam Release
                      </p>
                      <p className="mt-1 truncate text-xs font-medium text-blit-ink-soft">
                        Will Be Released Soon
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 px-4 py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-blit-ink/25 bg-white text-blit-ink">
                    <Mail className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blit-amber">
                      Email Dispatch
                    </p>
                    <p className="mt-1 truncate text-xs font-medium text-blit-ink">
                      Early Release &amp; Updates
                    </p>
                  </div>
                </div>
              </div>

              {!isDatabaseConfigured && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 border border-blit-amber/50 bg-blit-ivory p-4 text-xs leading-relaxed text-blit-ink"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-blit-amber" />
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blit-amber">
                      Registration Opening Soon
                    </p>
                    <p className="mt-1 text-blit-ink-soft">
                      The early-release mailing database is currently being
                      connected. Submissions are not being stored yet&mdash;please
                      check back shortly once live registration opens.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blit-ink"
                  >
                    Email Address
                  </label>
                  <div className="relative mt-2">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blit-grey"
                    />
                    <input
                      id="waitlist-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Enter your email address"
                      value={email}
                      onFocus={handleEmailFocus}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === "loading"}
                      className="w-full border border-blit-ink/35 bg-blit-ivory/40 py-3.5 pl-10 pr-4 text-sm text-blit-ink placeholder:text-blit-grey/70 transition-colors focus:border-blit-blue focus:bg-white focus:outline-none disabled:opacity-60"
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
                    className="mt-1 h-4 w-4 accent-[#384e6c]"
                  />
                  <label
                    htmlFor="waitlist-consent"
                    className="text-xs leading-relaxed text-blit-ink-soft"
                  >
                    I consent to R&amp;R Games storing my email address to send{" "}
                    <strong className="font-medium text-blit-ink">
                      Backrooms: Lost In Time
                    </strong>{" "}
                    early-release notifications, development updates, and
                    potential early-access invitations in accordance with the{" "}
                    <Link
                      href="/privacy"
                      className="font-medium text-blit-blue underline underline-offset-2 hover:text-blit-ink"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 bg-blit-ink px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-blit-ivory transition-colors hover:bg-blit-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blit-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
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
                    className="flex items-start gap-2.5 border border-blit-blue bg-blit-blue-soft p-3.5 text-xs leading-relaxed text-blit-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blit-blue" />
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

                <div className="space-y-2 border-t border-blit-rule pt-4">
                  <p className="text-[11px] leading-relaxed text-blit-grey">
                    Privacy &amp; consent notice: Your email is stored privately
                    for Backrooms: Lost In Time updates and release alerts only,
                    never sold or shared with third parties, and you can opt out
                    at any time.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-blit-grey">
                    <span>Steam PC Release &middot; M.E.G. Dispatch</span>
                    <div className="flex items-center gap-5">
                      <Link
                        href="/privacy"
                        className="underline underline-offset-2 hover:text-blit-ink"
                      >
                        Privacy Policy
                      </Link>
                      <Link
                        href="/unsubscribe"
                        className="underline underline-offset-2 hover:text-blit-ink"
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
