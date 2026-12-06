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
    <section id="early-access" className="scroll-mt-44 retro-window">
      <div className="retro-titlebar flex items-center justify-between gap-2 px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
        <span>FORM MEG-07-R // SIGNUP.CGI &mdash; RESEARCH LIST ENROLLMENT</span>
        <span className="hidden text-[#f3de8a] sm:inline">
          BACKROOMS: LOST IN TIME
        </span>
      </div>

      <div className="bg-[#f2ecda] p-3.5 text-[#171612] sm:p-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Dispatch Notice Column */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
                [DISPATCH REGISTRATION] // EARLY RELEASE
              </p>
              <h2 className="mt-1 font-mono text-xl font-bold leading-snug text-[#14130f] sm:text-2xl">
                JOIN THE M.E.G. RESEARCH LIST
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-[#2b2922] sm:text-[13px]">
                Register your email to receive{" "}
                <strong className="font-semibold text-[#11110d]">
                  Backrooms: Lost In Time
                </strong>{" "}
                early-release notifications, development updates and a chance to
                gain early access.
              </p>

              <div className="mt-3.5 border border-[#8a5b14] bg-[#fbf5df] p-3 text-xs leading-relaxed text-[#3a3425]">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#8a5b14]">
                  ELIGIBILITY NOTICE:
                </p>
                <p className="mt-1">
                  Signing up provides a{" "}
                  <strong className="text-[#14130f]">
                    chance to receive an early-access opportunity
                  </strong>
                  , not an automatic or guaranteed invitation. You may
                  unsubscribe at any time.
                </p>
              </div>
            </div>

            <p className="border-t border-[#8e8772] pt-2.5 font-mono text-[10px] leading-relaxed text-[#544f42]">
              TRANSMISSION LOG: Stay informed about development progress,
              release announcements and potential early-access opportunities.
            </p>
          </div>

          {/* Right Retro Enrollment Form Desk */}
          <div className="retro-inset bg-[#e9e2ce] p-3.5 sm:p-4 lg:col-span-7">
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
                  className="group flex items-center justify-between gap-2.5 border-b border-[#6e6857] px-3 py-2.5 transition-colors hover:bg-[#18355c] hover:text-[#f7f4e8] sm:border-b-0 sm:border-r"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="retro-btn flex h-8 w-8 shrink-0 items-center justify-center">
                      <SteamLogo className="h-4 w-4 text-[#14130f]" />
                    </span>
                    <div className="min-w-0 leading-tight font-mono">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#18355c] group-hover:text-[#f3de8a]">
                        Steam Release
                      </p>
                      <p className="mt-0.5 truncate text-[11px] font-bold">
                        Wishlist on Steam
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              ) : (
                <div
                  className="flex items-center gap-2.5 border-b border-[#6e6857] px-3 py-2.5 sm:border-b-0 sm:border-r"
                  aria-label="Planned for Steam — will be released soon"
                >
                  <span className="retro-inset flex h-8 w-8 shrink-0 items-center justify-center bg-white text-[#14130f]">
                    <SteamLogo className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 leading-tight font-mono">
                    <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#18355c]">
                      Upcoming Steam Release
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-[#3f3b31]">
                      Will Be Released Soon
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2.5 px-3 py-2.5">
                <span className="retro-inset flex h-8 w-8 shrink-0 items-center justify-center bg-white text-[#14130f]">
                  <Mail className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                </span>
                <div className="min-w-0 leading-tight font-mono">
                  <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#8a5b14]">
                    Email Dispatch
                  </p>
                  <p className="mt-0.5 truncate text-[11px] font-semibold text-[#14130f]">
                    Early Release &amp; Updates
                  </p>
                </div>
              </div>
            </div>

            {!isDatabaseConfigured && (
              <div
                role="status"
                className="mb-4 flex items-start gap-2.5 border border-[#8a5b14] bg-[#fbf5df] p-3 text-xs leading-relaxed text-[#262218]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8a5b14]" />
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#8a5b14]">
                    Registration Opening Soon
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#453e2d]">
                    The early-release mailing database is currently being
                    connected. Submissions are not being stored yet&mdash;please
                    check back shortly once live registration opens.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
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
                  className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#14130f]"
                >
                  EMAIL ADDRESS:
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5c5749]"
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
                    className="retro-inset w-full bg-white py-2.5 pl-9 pr-3 font-mono text-xs text-[#14130f] placeholder:text-[#787260] focus:outline-2 focus:outline-[#18355c] disabled:opacity-60"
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
                  className="mt-0.5 h-4 w-4 accent-[#18355c]"
                />
                <label
                  htmlFor="waitlist-consent"
                  className="text-xs leading-relaxed text-[#2d2b24]"
                >
                  I consent to R&amp;R Games storing my email address to send{" "}
                  <strong className="font-semibold text-[#14130f]">
                    Backrooms: Lost In Time
                  </strong>{" "}
                  early-release notifications, development updates, and
                  potential early-access invitations in accordance with the{" "}
                  <Link href="/privacy" className="retro-link font-semibold">
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="retro-btn-primary inline-flex w-full items-center justify-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>RECORDING ENTRY...</span>
                  </>
                ) : (
                  <span>[ JOIN THE RESEARCH LIST ]</span>
                )}
              </button>

              {status === "success" && feedback && (
                <div
                  role="status"
                  className="flex items-start gap-2 border border-[#18355c] bg-[#e1ebf8] p-2.5 font-mono text-[11px] leading-relaxed text-[#102542]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#18355c]" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && feedback && (
                <div
                  role="alert"
                  className="flex items-start gap-2 border border-[#8f2d14] bg-[#fbe5df] p-2.5 font-mono text-[11px] leading-relaxed text-[#6e1f0c]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8f2d14]" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="space-y-1.5 border-t border-[#8e8772] pt-3">
                <p className="text-[11px] leading-relaxed text-[#4f4b3e]">
                  Privacy &amp; consent notice: Your email is stored privately
                  for Backrooms: Lost In Time updates and release alerts only,
                  never sold or shared with third parties, and you can opt out
                  at any time.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#4f4b3e]">
                  <span>STEAM PC RELEASE &middot; M.E.G. DISPATCH</span>
                  <div className="flex items-center gap-3">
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
