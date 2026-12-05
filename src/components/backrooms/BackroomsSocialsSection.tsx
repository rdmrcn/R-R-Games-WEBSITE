"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { GameSocialChannel } from "@/config/site";
import {
  TikTokIcon,
  YouTubeIcon,
  XTwitterIcon,
} from "@/components/icons/BrandIcons";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics/client";

interface BackroomsSocialsSectionProps {
  socials: readonly GameSocialChannel[];
}

function getSocialIcon(id: GameSocialChannel["id"]) {
  if (id === "tiktok") return TikTokIcon;
  if (id === "youtube") return YouTubeIcon;
  return XTwitterIcon;
}

function getSocialEvent(id: GameSocialChannel["id"]): AnalyticsEventName {
  if (id === "tiktok") return "social_tiktok_click";
  if (id === "youtube") return "social_youtube_click";
  return "social_x_click";
}

export function BackroomsSocialsSection({
  socials,
}: BackroomsSocialsSectionProps) {
  return (
    <section
      id="game-socials"
      className="bg-blit-black py-16 text-blit-ivory sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-t border-blit-dark-rule pt-10 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blit-yellow">
              Backrooms: Lost In Time // Official Channels
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Follow the Project
            </h2>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-corp-muted sm:text-sm">
              Dedicated social media channels for Backrooms: Lost In Time.
              Additional channels will activate as official accounts open.
            </p>
          </div>

          {/* Consistent 3-Icon Social Row: TikTok Active, YouTube & X Disabled Placeholders */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {socials.map((channel) => {
              const Icon = getSocialIcon(channel.id);

              if (channel.active && channel.url) {
                return (
                  <a
                    key={channel.id}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent(getSocialEvent(channel.id), {
                        game: "backrooms-lost-in-time",
                      })
                    }
                    className="group flex items-center justify-between gap-4 border border-blit-yellow/55 bg-blit-charcoal px-4 py-3.5 transition-colors hover:border-blit-yellow hover:bg-blit-yellow hover:text-blit-black"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0" />
                      <div className="leading-tight">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em]">
                          {channel.label}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] opacity-80">
                          {channel.handle || "Official"}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  </a>
                );
              }

              // Strictly disabled / non-clickable placeholder — never navigates or tracks outbound click
              return (
                <div
                  key={channel.id}
                  role="button"
                  aria-disabled="true"
                  title={`${channel.label} — official channel coming soon`}
                  className="flex cursor-not-allowed select-none items-center justify-between gap-4 border border-blit-dark-rule bg-[#121210] px-4 py-3.5 text-corp-muted/65"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 opacity-60" />
                    <div className="leading-tight">
                      <p className="font-mono text-xs font-medium uppercase tracking-[0.12em]">
                        {channel.label}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] opacity-75">
                        Coming Soon
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
