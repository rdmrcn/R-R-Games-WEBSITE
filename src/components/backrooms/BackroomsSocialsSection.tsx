"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { GameSocialChannel } from "@/config/site";
import {
  DiscordIcon,
  InstagramIcon,
  TikTokIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "@/components/icons/BrandIcons";
import { socialEventFor } from "@/components/layout/SiteSocialLinks";
import { trackEvent } from "@/lib/analytics/client";

interface BackroomsSocialsSectionProps {
  socials: readonly GameSocialChannel[];
}

function getSocialIcon(id: GameSocialChannel["id"]) {
  switch (id) {
    case "youtube":
      return YouTubeIcon;
    case "instagram":
      return InstagramIcon;
    case "tiktok":
      return TikTokIcon;
    case "twitter":
      return XTwitterIcon;
    case "discord":
      return DiscordIcon;
  }
}

export function BackroomsSocialsSection({
  socials,
}: BackroomsSocialsSectionProps) {
  const activeCount = socials.filter((c) => c.active && c.url).length;
  const scheduledCount = socials.length - activeCount;

  return (
    <section id="game-socials" className="scroll-mt-56 retro-window">
      <div className="retro-titlebar flex items-center justify-between px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
        <span>EXTERNAL_LINKS.HTM &mdash; OFFICIAL PROJECT CHANNELS</span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
        </span>
      </div>

      <div className="bg-[#f2ecda] p-4 text-[#171612] sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8e8772] pb-3">
          <div>
            <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#18355c]">
              [EXTERNAL TRANSMISSIONS] // BACKROOMS: LOST IN TIME
            </p>
            <h2 className="mt-1 font-mono text-xl font-bold text-[#14130f] sm:text-2xl">
              Follow the Project
            </h2>
          </div>
          <span className="font-mono text-xs font-semibold text-[#544f42]">
            {activeCount} ACTIVE {activeCount === 1 ? "CHANNEL" : "CHANNELS"}
            {scheduledCount > 0 ? ` / ${scheduledCount} SCHEDULED` : ""}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {socials.map((channel) => {
            const Icon = getSocialIcon(channel.id);

            if (channel.active && channel.url) {
              const eventName = socialEventFor(channel);
              return (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (eventName) {
                      trackEvent(eventName, {
                        game: "backrooms-lost-in-time",
                      });
                    }
                  }}
                  className="retro-btn-yellow flex items-center justify-between gap-3 px-4 py-3.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="h-5 w-5 shrink-0" />
                    <div className="min-w-0 font-mono leading-tight">
                      <p className="text-sm font-bold uppercase">
                        {channel.label}
                      </p>
                      <p className="mt-0.5 truncate text-xs">
                        {channel.handle || "Official"} &middot; ACTIVE
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              );
            }

            return (
              <div
                key={channel.id}
                aria-disabled="true"
                title={`${channel.label} — official channel coming soon`}
                className="retro-inset flex cursor-not-allowed select-none items-center justify-between gap-3 bg-[#e6dfd0] px-4 py-3.5 text-[#6a6558] opacity-80"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className="h-5 w-5 shrink-0 opacity-60" />
                  <div className="min-w-0 font-mono leading-tight">
                    <p className="text-sm font-bold uppercase">
                      {channel.label}
                    </p>
                    <p className="mt-0.5 text-xs uppercase">
                      OFFLINE &middot; COMING SOON
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
