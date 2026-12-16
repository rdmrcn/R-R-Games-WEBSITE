"use client";

import React from "react";
import { SITE_CONFIG, type SocialChannel, type SocialChannelId } from "@/config/site";
import {
  DiscordIcon,
  InstagramIcon,
  TikTokIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "@/components/icons/BrandIcons";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics/client";

function getSocialIcon(id: SocialChannelId) {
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

function getSocialEvent(id: SocialChannelId): AnalyticsEventName | null {
  if (id === "instagram") return "social_instagram_click";
  if (id === "tiktok") return "social_tiktok_click";
  if (id === "youtube") return "social_youtube_click";
  if (id === "twitter") return "social_x_click";
  return null;
}

export function socialEventFor(channel: SocialChannel) {
  return getSocialEvent(channel.id);
}

export function SiteSocialLinks({
  className = "",
  itemClassName = "",
  iconClassName = "h-4 w-4",
  source = "site_social_row",
}: {
  className?: string;
  itemClassName?: string;
  iconClassName?: string;
  source?: string;
}) {
  return (
    <nav aria-label="Official social channels" className={className}>
      {SITE_CONFIG.socials.map((channel) => {
        const Icon = getSocialIcon(channel.id);
        const live = Boolean(channel.active && channel.url);

        if (live && channel.url) {
          const eventName = getSocialEvent(channel.id);
          return (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${channel.label}${channel.handle ? ` ${channel.handle}` : ""} (opens in a new tab)`}
              onClick={() => {
                if (eventName) {
                  trackEvent(eventName, { source, channel: channel.id });
                }
              }}
              className={`inline-flex h-9 w-9 items-center justify-center text-corp-muted transition-colors hover:text-white ${itemClassName}`}
            >
              <Icon className={iconClassName} />
            </a>
          );
        }

        return (
          <span
            key={channel.id}
            aria-disabled="true"
            aria-label={`${channel.label} — channel not linked yet`}
            title={`${channel.label} — coming soon`}
            className={`inline-flex h-9 w-9 cursor-not-allowed items-center justify-center text-corp-muted/45 ${itemClassName}`}
          >
            <Icon className={`${iconClassName} opacity-70`} />
          </span>
        );
      })}
    </nav>
  );
}
