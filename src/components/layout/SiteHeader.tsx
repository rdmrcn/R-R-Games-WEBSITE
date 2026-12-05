"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { TikTokIcon } from "@/components/icons/BrandIcons";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isBackroomsPage = pathname?.startsWith("/games/backrooms-lost-in-time");

  return (
    <header className="sticky top-0 z-50 border-b border-studio-rule bg-[#0b0b0a]/95 text-studio-ink backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Studio Brand */}
        <Link
          href="/"
          aria-label="R&R Games — Home"
          className="group flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-studio-brass"
          onClick={() => setMobileOpen(false)}
        >
          <RRGamesLogo variant="header" />
        </Link>

        {/* Minimalist Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {SITE_CONFIG.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-[0.14em] text-studio-muted transition-colors hover:text-studio-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions — Sharp Commercial Chrome */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={SITE_CONFIG.social.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Backrooms: Lost In Time on TikTok"
            className="inline-flex h-8 w-8 items-center justify-center border border-studio-rule text-studio-muted transition-colors hover:border-studio-ink/50 hover:text-studio-ink"
            title={SITE_CONFIG.social.tiktok.label}
          >
            <TikTokIcon className="h-3.5 w-3.5" />
          </a>

          <Link
            href={SITE_CONFIG.featuredGamePath}
            className={`inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
              isBackroomsPage
                ? "border border-archive-ochre/60 bg-archive-dark-panel text-archive-ochre"
                : "bg-studio-ink text-[#0b0b0a] hover:bg-archive-ochre"
            }`}
          >
            <span>Backrooms: Lost In Time</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex md:hidden h-9 w-9 items-center justify-center border border-studio-rule text-studio-ink hover:border-studio-ink/40"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-studio-rule bg-[#0e0e0c] px-4 pb-6 pt-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-studio-rule/70">
            {SITE_CONFIG.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 font-mono text-xs uppercase tracking-[0.16em] text-studio-muted hover:text-studio-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5 pt-4 border-t border-studio-rule">
            <Link
              href={SITE_CONFIG.featuredGamePath}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-studio-ink px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0b0b0a]"
            >
              <span>Backrooms: Lost In Time</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <a
              href={SITE_CONFIG.social.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-studio-rule px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-studio-ink"
            >
              <TikTokIcon className="h-3.5 w-3.5" />
              <span>TikTok {SITE_CONFIG.social.tiktok.handle}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
