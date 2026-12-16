"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { SITE_CONFIG, type SocialChannelId } from "@/config/site";
import {
  DiscordIcon,
  InstagramIcon,
  TikTokIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "@/components/icons/BrandIcons";
import { trackEvent } from "@/lib/analytics/client";
import { socialEventFor } from "@/components/layout/SiteSocialLinks";

function getStudioSocialIcon(id: SocialChannelId) {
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

export function StudioSocialLinksSection() {
  const channels = SITE_CONFIG.socials;

  return (
    <section
      id="social-links"
      className="scroll-mt-20 border-b border-corp-border bg-corp-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-corp-silver">
            Official Studio Channels
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-corp-ink sm:text-4xl">
            Social Links &amp; Community
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-corp-muted sm:text-[15px]">
            Follow R&amp;R Games across our studio community platforms for
            trailers, development updates, playtest announcements, and
            discussions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((channel) => {
            const Icon = getStudioSocialIcon(channel.id);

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
                        source: "contact_page_social_grid",
                        channel: channel.id,
                      });
                    }
                  }}
                  className="group flex flex-col justify-between border border-corp-navy-accent bg-corp-bg p-6 transition-colors hover:border-corp-silver hover:bg-corp-navy/50"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center border border-corp-navy-accent bg-corp-navy text-white transition-colors group-hover:border-corp-silver">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-silver group-hover:text-white">
                        <span>Active</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-corp-ink group-hover:text-white">
                      {channel.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-corp-muted">
                      {channel.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-corp-border pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-silver group-hover:text-white">
                    Open Official {channel.label} &rarr;
                  </div>
                </a>
              );
            }

            return (
              <div
                key={channel.id}
                aria-disabled="true"
                title={`${channel.label} — official studio channel coming soon`}
                className="flex cursor-not-allowed select-none flex-col justify-between border border-corp-border bg-corp-bg/85 p-6 text-corp-muted opacity-80"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center border border-corp-border bg-corp-surface text-corp-silver opacity-70">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-corp-border bg-corp-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                      <Clock className="h-3 w-3 text-corp-silver" />
                      <span>Coming Soon</span>
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-corp-ink">
                    {channel.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-corp-muted">
                    {channel.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-corp-border pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted/80">
                  Official Studio Link Opening Soon
                </div>
              </div>
            );
          })}

          <Link
            href="/games/backrooms-lost-in-time#game-socials"
            onClick={() =>
              trackEvent("backrooms_card_click", {
                source: "contact_page_social_grid",
              })
            }
            className="group flex flex-col justify-between border border-[#4a4330] bg-[#141512] p-6 transition-colors hover:border-[#e5cd77]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center border border-[#5e5232] bg-[#1e1b12] text-[#f3de8a]">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 border border-[#e5cd77]/50 bg-[#1e1b12] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f3de8a]">
                  <span>Active Game Channels</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                Backrooms: Lost In Time
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-corp-muted">
                Looking for game-specific updates? Visit the dedicated
                Backrooms: Lost In Time social channels, including live
                Instagram (
                <span className="text-[#f3de8a]">@blit_steam</span>) and TikTok
                (<span className="text-[#f3de8a]">@projectmegr</span>).
              </p>
            </div>

            <div className="mt-5 border-t border-[#3b3525] pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f3de8a]">
              Open Backrooms Channels &rarr;
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
