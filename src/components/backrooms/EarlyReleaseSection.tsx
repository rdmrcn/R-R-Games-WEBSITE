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
        "Please check the consent box to register for Early Access Notify."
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
          source: "early_access_notify",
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
          "You're registered for Backrooms: Lost In Time Early Access Notify and an early-access chance."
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
    <section id="early-access" className="scroll-mt-56 retro-window">
      <div className="retro-titlebar flex items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
        <span>
          FORM MEG-07-R // EARLY_ACCESS_NOTIFY.CGI &mdash; EARLY ACCESS REGISTRY
        </span>
        <span className="hidden text-[#f3de8a] sm:inline">
          BACKROOMS: LOST IN TIME
        </span>
      </div>

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Dispatch Notice Column */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div>
              <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
                [EARLY ACCESS NOTIFY] // REGISTRY OPEN
              </p>
              <h2 className="mt-1.5 font-mono text-2xl font-bold leading-snug text-[#14130f] sm:text-[1.8rem]">
                REGISTER FOR EARLY ACCESS CHANCE
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#2b2922] sm:text-base">
                Register your email for{" "}
                <strong className="font-semibold text-[#11110d]">
                  Backrooms: Lost In Time
                </strong>{" "}
                Early Access Notify&mdash;receive release notifications,
                development updates, and a chance to gain early access.
              </p>

              <div className="mt-4 border-2 border-[#8a5b14] bg-[#fbf5df] p-3.5 text-sm leading-relaxed text-[#3a3425] sm:text-[15px]">
                <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#8a5b14]">
                  EARLY ACCESS NOTIFY &middot; ELIGIBILITY NOTICE:
                </p>
                <p className="mt-1.5">
                  Signing up provides a{" "}
                  <strong className="text-[#14130f]">
                    chance to receive an early-access opportunity
                  </strong>
                  , not an automatic or guaranteed invitation. You may
                  unsubscribe at any time.
                </p>
              </div>
            </div>

            <p className="border-t border-[#8e8772] pt-3 font-mono text-xs leading-relaxed text-[#4f4a3d]">
              EARLY ACCESS NOTIFY LOG: Stay informed about development progress,
              Steam release alerts, and potential early-access invitations.
            </p>
          </div>

          {/* Right Retro Registration Form Desk */}
          <div className="retro-inset bg-[#e9e2ce] p-4 sm:p-5 lg:col-span-7">
            {/* Side-by-Side Official Steam Logo & Email Icon Strip */}
            <div className="mb-4 grid grid-cols-1 border border-[#6e6857] bg-[#f7f3e5] sm:grid-cols-2">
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
                  className="group flex items-center justify-between gap-3 border-b border-[#6e6857] px-3.5 py-3 transition-colors hover:bg-[#18355c] hover:text-[#f7f4e8] sm:border-b-0 sm:border-r"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="retro-btn flex h-9 w-9 shrink-0 items-center justify-center">
                      <SteamLogo className="h-5 w-5 text-[#14130f]" />
                    </span>
                    <div className="min-w-0 leading-tight font-mono">
                      <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#18355c] group-hover:text-[#f3de8a]">
                        Steam Release
                      </p>
                      <p className="mt-0.5 truncate text-[13px] font-bold">
                        Wishlist on Steam
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              ) : (
                <div
                  className="flex items-center gap-3 border-b border-[#6e6857] px-3.5 py-3 sm:border-b-0 sm:border-r"
                  aria-label="Planned for Steam — will be released soon"
                >
                  <span className="retro-inset flex h-9 w-9 shrink-0 items-center justify-center bg-white text-[#14130f]">
                    <SteamLogo className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 leading-tight font-mono">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#18355c]">
                      Upcoming Steam Release
                    </p>
                    <p className="mt-0.5 truncate text-[13px] text-[#3f3b31]">
                      Will Be Released Soon
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3 px-3.5 py-3">
                <span className="retro-inset flex h-9 w-9 shrink-0 items-center justify-center bg-white text-[#14130f]">
                  <Mail className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
                </span>
                <div className="min-w-0 leading-tight font-mono">
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#8a5b14]">
                    Early Access Notify
                  </p>
                  <p className="mt-0.5 truncate text-[13px] font-semibold text-[#14130f]">
                    Early Access &amp; Updates
                  </p>
                </div>
              </div>
            </div>

            {!isDatabaseConfigured && (
              <div
                role="status"
                className="mb-4 flex items-start gap-2.5 border border-[#8a5b14] bg-[#fbf5df] p-3.5 text-sm leading-relaxed text-[#262218]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8a5b14]" />
                <div>
                  <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.1em] text-[#8a5b14]">
                    Registration Opening Soon
                  </p>
                  <p className="mt-1 text-[13px] text-[#453e2d] sm:text-sm">
                    The early-access notification database is currently being
                    connected. Submissions are not being stored yet&mdash;please
                    check back shortly once live registration opens.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                  className="block font-mono text-[13px] font-bold uppercase tracking-[0.12em] text-[#14130f]"
                >
                  EMAIL ADDRESS:
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5c5749]"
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
                    className="retro-inset w-full bg-white py-3 pl-10 pr-3.5 font-mono text-sm text-[#14130f] placeholder:text-[#787260] focus:outline-2 focus:outline-[#18355c] disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <input
                  id="waitlist-consent"
                  name="consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  disabled={status === "loading"}
                  className="mt-1 h-4 w-4 accent-[#18355c]"
                />
                <label
                  htmlFor="waitlist-consent"
                  className="text-sm leading-relaxed text-[#2d2b24]"
                >
                  I consent to R&amp;R Games storing my email address to send{" "}
                  <strong className="font-semibold text-[#14130f]">
                    Backrooms: Lost In Time
                  </strong>{" "}
                  early-access notifications, development updates, and potential
                  early-access invitations in accordance with the{" "}
                  <Link href="/privacy" className="retro-link font-semibold">
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="retro-btn-primary inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 font-mono text-sm font-bold uppercase tracking-[0.12em] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>RECORDING ENTRY...</span>
                  </>
                ) : (
                  <span>[ REGISTER FOR EARLY ACCESS CHANCE ]</span>
                )}
              </button>

              {status === "success" && feedback && (
                <div
                  role="status"
                  className="flex items-start gap-2 border border-[#18355c] bg-[#e1ebf8] p-3 font-mono text-[13px] leading-relaxed text-[#102542]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#18355c]" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && feedback && (
                <div
                  role="alert"
                  className="flex items-start gap-2 border border-[#8f2d14] bg-[#fbe5df] p-3 font-mono text-[13px] leading-relaxed text-[#6e1f0c]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8f2d14]" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="space-y-2 border-t border-[#8e8772] pt-3">
                <p className="text-[13px] leading-relaxed text-[#4f4b3e]">
                  Privacy &amp; consent notice: Your email is stored privately
                  for Backrooms: Lost In Time updates and release alerts only,
                  never sold or shared with third parties, and you can opt out
                  at any time.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#4f4b3e]">
                  <span>STEAM PC RELEASE &middot; EARLY ACCESS NOTIFY</span>
                  <div className="flex items-center gap-3.5">
                    <Link href="/privacy" className="retro-link">
                      Privacy Policy
                    </Link>
                    <Link href="/unsubscribe" className="retro-link">
                      Unsubscribe
                    </Link>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
