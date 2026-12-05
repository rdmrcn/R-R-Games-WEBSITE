"use client";

import React from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { SteamLogo } from "@/components/icons/BrandIcons";
import { trackEvent } from "@/lib/analytics/client";

interface BackroomsSteamSectionProps {
  steamStoreUrl: string | null;
}

export function BackroomsSteamSection({
  steamStoreUrl,
}: BackroomsSteamSectionProps) {
  const resolvedUrl = steamStoreUrl?.trim() || null;

  return (
    <section
      id="steam-wishlist"
      className="border-b border-blit-dark-rule bg-blit-black py-16 text-blit-ivory sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        <div className="border border-blit-dark-rule bg-blit-charcoal">
          {/* Top Commercial Steam Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blit-dark-rule bg-[#12161d] px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-2 text-blit-ivory">
              <SteamLogo className="h-4 w-4 text-blit-ivory" />
              <span>STEAM PC RELEASE</span>
            </span>
            <span className="text-blit-yellow">WILL BE RELEASED SOON</span>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            {/* Left: Official Steam Emblem + Commercial Messaging */}
            <div className="lg:col-span-7 flex flex-col gap-5 sm:flex-row sm:items-start">
              {resolvedUrl ? (
                <a
                  href={resolvedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("steam_wishlist_click", {
                      source: "steam_section_logo",
                    })
                  }
                  aria-label="Open Backrooms: Lost In Time on Steam"
                  className="flex h-16 w-16 shrink-0 items-center justify-center border border-blit-blue bg-[#16202d] text-white transition-colors hover:border-blit-yellow hover:text-blit-yellow"
                >
                  <SteamLogo className="h-9 w-9" />
                </a>
              ) : (
                <div
                  aria-label="Official Steam logo — upcoming PC release"
                  className="flex h-16 w-16 shrink-0 items-center justify-center border border-blit-dark-rule bg-[#141820] text-blit-ivory"
                >
                  <SteamLogo className="h-9 w-9" />
                </div>
              )}

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-blit-yellow">
                  WISHLIST FOR THE UPCOMING RELEASE
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                  Backrooms: Lost In Time on Steam
                </h2>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-corp-muted">
                  <strong className="font-medium text-blit-ivory">
                    WILL BE RELEASED SOON.
                  </strong>{" "}
                  {resolvedUrl
                    ? "Visit the official Steam store page to wishlist Backrooms: Lost In Time and receive Steam launch alerts."
                    : "The official Backrooms: Lost In Time Steam store page is being prepared. Join the M.E.G. Research List below to be notified the moment Wishlisting opens."}
                </p>
              </div>
            </div>

            {/* Right: Active Steam CTA (once URL exists) OR Disabled Honest Upcoming Button */}
            <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
              {resolvedUrl ? (
                <a
                  href={resolvedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("steam_wishlist_click", {
                      source: "steam_section_button",
                    })
                  }
                  className="inline-flex w-full items-center justify-center gap-3 bg-blit-blue px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white border border-white/20 transition-colors hover:bg-[#476389] sm:w-auto"
                >
                  <SteamLogo className="h-4 w-4" />
                  <span>Wishlist on Steam</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <div className="w-full space-y-2.5 lg:max-w-xs">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2.5 border border-blit-dark-rule bg-[#12151b] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-corp-muted opacity-85"
                  >
                    <SteamLogo className="h-4 w-4 opacity-70" />
                    <span>Wishlist on Steam</span>
                    <Clock className="h-3.5 w-3.5 text-blit-yellow" />
                  </button>
                  <p className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-blit-yellow lg:text-right">
                    Store Page Opening Soon &middot; Will Be Released Soon
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
