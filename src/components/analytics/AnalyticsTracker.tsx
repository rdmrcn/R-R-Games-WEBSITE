"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import {
  extractUtmParams,
  getAnalyticsConsent,
  getOrCreateSessionId,
  getOrCreateVisitorToken,
  sendAnalyticsPayload,
  setAnalyticsConsent,
  type ConsentState,
} from "@/lib/analytics/client";

export function AnalyticsTracker() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentState>("unset");
  const [hydrated, setHydrated] = useState(false);
  const pageEnteredAtRef = useRef<number>(Date.now());

  const isDeveloperRoute = pathname?.startsWith("/developer");

  useEffect(() => {
    setConsent(getAnalyticsConsent());
    setHydrated(true);

    const onConsentChange = () => {
      setConsent(getAnalyticsConsent());
    };
    window.addEventListener("rr-analytics-consent-changed", onConsentChange);
    return () => {
      window.removeEventListener(
        "rr-analytics-consent-changed",
        onConsentChange
      );
    };
  }, []);

  // Record pageviews and engagement time strictly when user has granted consent
  useEffect(() => {
    if (!hydrated || consent !== "granted" || !pathname || isDeveloperRoute) {
      return;
    }

    pageEnteredAtRef.current = Date.now();
    const sessionId = getOrCreateSessionId();
    const { token, isReturning } = getOrCreateVisitorToken();
    const { utmSource, utmMedium, utmCampaign } = extractUtmParams(
      window.location.search
    );

    sendAnalyticsPayload({
      type: "pageview",
      path: pathname,
      sessionId,
      visitorToken: token,
      isReturning,
      referrer: document.referrer || null,
      utmSource,
      utmMedium,
      utmCampaign,
    });

    const sendEngagement = () => {
      const elapsedSeconds = Math.round(
        (Date.now() - pageEnteredAtRef.current) / 1000
      );
      if (elapsedSeconds >= 2) {
        sendAnalyticsPayload({
          type: "engagement",
          path: pathname,
          sessionId,
          visitorToken: token,
          engagementSeconds: elapsedSeconds,
        });
        pageEnteredAtRef.current = Date.now();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        sendEngagement();
      } else {
        pageEnteredAtRef.current = Date.now();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      sendEngagement();
    };
  }, [hydrated, consent, pathname, isDeveloperRoute]);

  const handleAccept = () => {
    setAnalyticsConsent("granted");
    setConsent("granted");
  };

  const handleDecline = () => {
    setAnalyticsConsent("denied");
    setConsent("denied");
  };

  return (
    <>
      {consent === "granted" && !isDeveloperRoute && <Analytics />}

      {hydrated && consent === "unset" && !isDeveloperRoute && (
        <aside
          role="dialog"
          aria-label="Privacy and analytics preferences"
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl border border-corp-border bg-corp-surface/95 p-4 text-corp-ink shadow-2xl shadow-black/60 backdrop-blur-sm sm:bottom-5 sm:left-6 sm:right-auto sm:p-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-corp-silver">
                Privacy &amp; Analytics Consent
              </p>
              <p className="text-xs leading-relaxed text-corp-muted">
                R&amp;R Games uses privacy-safe, aggregated analytics (without
                storing raw IP addresses or selling data) to understand how
                visitors explore our studio and games.{" "}
                <Link
                  href="/privacy"
                  className="text-corp-ink underline decoration-corp-silver/60 underline-offset-2 hover:text-white"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={handleDecline}
                className="border border-corp-border bg-corp-bg px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-corp-muted transition-colors hover:border-corp-silver hover:text-corp-ink"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="bg-corp-ink px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-corp-bg transition-colors hover:bg-corp-silver"
              >
                Accept
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
