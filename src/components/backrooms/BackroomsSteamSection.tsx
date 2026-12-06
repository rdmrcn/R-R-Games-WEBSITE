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
    <section id="steam-wishlist" className="scroll-mt-48 retro-window">
      <div className="retro-titlebar flex items-center justify-between gap-2 px-3 py-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em]">
        <span className="inline-flex items-center gap-2">
          <SteamLogo className="h-3.5 w-3.5 text-[#f7f4e8]" />
          <span>STEAM_RELEASE.HTM &mdash; PC DISTRIBUTION</span>
        </span>
        <span className="bg-[#1b1407] px-1.5 py-0.5 text-[9px] text-[#f3de8a]">
          WILL BE RELEASED SOON
        </span>
      </div>

      <div className="bg-[#e9e3ce] p-4 text-[#171612] sm:p-6">
        <div className="retro-inset grid grid-cols-1 gap-4 bg-[#f5f0e1] p-4 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start lg:col-span-7">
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
                className="retro-btn-primary flex h-14 w-14 shrink-0 items-center justify-center"
              >
                <SteamLogo className="h-8 w-8" />
              </a>
            ) : (
              <div
                aria-label="Official Steam logo — upcoming PC release"
                className="retro-inset-dark flex h-14 w-14 shrink-0 items-center justify-center bg-[#141a24] text-[#f4efe0]"
              >
                <SteamLogo className="h-8 w-8" />
              </div>
            )}

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#8a5b14]">
                WISHLIST FOR THE UPCOMING RELEASE
              </p>
              <h2 className="mt-1 font-mono text-lg font-bold text-[#14130f] sm:text-xl">
                Backrooms: Lost In Time on Steam
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2d2b24] sm:text-[13px]">
                <strong className="font-mono uppercase text-[#14130f]">
                  WILL BE RELEASED SOON.
                </strong>{" "}
                {resolvedUrl
                  ? "Visit the official Steam store page to wishlist Backrooms: Lost In Time and receive Steam launch alerts."
                  : "The official Backrooms: Lost In Time Steam store page is being prepared. Join the M.E.G. Research List below to be notified the moment Wishlisting opens."}
              </p>
            </div>
          </div>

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
                className="retro-btn-primary inline-flex w-full items-center justify-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] sm:w-auto"
              >
                <SteamLogo className="h-4 w-4" />
                <span>Wishlist on Steam</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <div className="w-full space-y-1.5 lg:max-w-[270px]">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="retro-btn inline-flex w-full cursor-not-allowed items-center justify-center gap-2 px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#5e594c] opacity-80"
                >
                  <SteamLogo className="h-4 w-4 opacity-70" />
                  <span>Wishlist on Steam</span>
                  <Clock className="h-3.5 w-3.5 text-[#8a5b14]" />
                </button>
                <p className="text-center font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#7a5010] lg:text-right">
                  STORE PAGE OPENING SOON &middot; WILL BE RELEASED SOON
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
