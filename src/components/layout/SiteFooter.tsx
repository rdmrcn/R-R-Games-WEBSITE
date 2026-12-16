"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";
import { STUDIO_GAMES } from "@/data/games";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";
import { SiteSocialLinks } from "@/components/layout/SiteSocialLinks";

export function SiteFooter() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  if (pathname?.startsWith("/developer")) {
    return null;
  }

  return (
    <footer className="border-t border-corp-border bg-[#0d0f14] text-corp-muted">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Corporate Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              aria-label="R&R Games — Home"
              className="inline-flex items-center"
            >
              <RRGamesLogo variant="footer" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-corp-muted">
              An independent game development and publishing studio creating
              original worlds, distinctive atmosphere, and focused player
              experiences.
            </p>
            <SiteSocialLinks
              className="flex items-center gap-0.5"
              source="footer_social_row"
            />
          </div>

          {/* Studio Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-corp-ink">
              Company
            </h2>
            <ul className="space-y-2 text-sm">
              {SITE_CONFIG.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-corp-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Games Catalog */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-corp-ink">
              Games
            </h2>
            <ul className="space-y-2.5 text-sm">
              {STUDIO_GAMES.map((game) => (
                <li key={game.slug}>
                  <Link
                    href={game.href}
                    className="text-corp-ink transition-colors hover:text-corp-silver"
                  >
                    {game.title}
                  </Link>
                  <span className="ml-2 font-mono text-xs uppercase tracking-[0.12em] text-corp-muted">
                    ({game.status})
                  </span>
                </li>
              ))}
            </ul>
            <p className="pt-2 text-xs leading-relaxed text-corp-muted/85">
              Each title published by R&amp;R Games maintains its own dedicated
              game page and social channels.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-corp-border pt-6 font-mono text-xs text-corp-muted sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.studioName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-corp-ink">
              Privacy Policy
            </Link>
            <Link
              href="/unsubscribe"
              className="transition-colors hover:text-corp-ink"
            >
              Unsubscribe
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
