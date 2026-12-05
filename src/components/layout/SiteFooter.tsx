import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { TikTokIcon } from "@/components/icons/BrandIcons";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-studio-rule bg-[#090908] text-studio-muted">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Studio Col */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              aria-label="R&R Games — Home"
              className="inline-flex items-center"
            >
              <RRGamesLogo variant="footer" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-studio-muted">
              Independent game development and publishing studio creating
              atmospheric worlds and focused player experiences.
            </p>
          </div>

          {/* Index */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-studio-ink">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              {SITE_CONFIG.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-studio-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects & Confirmed Social */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-studio-ink">
              Projects &amp; Official Channel
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/games/backrooms-lost-in-time"
                  className="text-studio-ink transition-colors hover:text-studio-brass"
                >
                  Backrooms: Lost In Time
                </Link>
              </li>
              <li>
                <Link
                  href="/games/backrooms-lost-in-time#early-access"
                  className="transition-colors hover:text-studio-ink"
                >
                  Early Release Research List
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={SITE_CONFIG.social.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-studio-rule bg-studio-surface px-3.5 py-2 font-mono text-xs text-studio-ink transition-colors hover:border-studio-brass/60 hover:text-studio-brass"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
                <span>TikTok / {SITE_CONFIG.social.tiktok.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <p className="mt-2 font-mono text-[11px] text-studio-muted/80">
                Official Backrooms: Lost In Time channel.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-studio-rule pt-6 font-mono text-[11px] text-studio-muted sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.studioName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-studio-ink">
              Privacy Policy
            </Link>
            <Link href="/unsubscribe" className="transition-colors hover:text-studio-ink">
              Unsubscribe
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
