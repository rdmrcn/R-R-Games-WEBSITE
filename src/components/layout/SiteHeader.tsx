"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { STUDIO_GAMES } from "@/data/games";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";
import { SiteSocialLinks } from "@/components/layout/SiteSocialLinks";
import { trackEvent } from "@/lib/analytics/client";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [gamesMenuOpen, setGamesMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isDeveloperRoute = pathname?.startsWith("/developer");

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setGamesMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setGamesMenuOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  if (isDeveloperRoute) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0b0d12]/85 text-corp-ink backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* R&R Games Primary Corporate Brand */}
        <Link
          href="/"
          aria-label="R&R Games — Home"
          className="group flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-corp-silver"
          onClick={() => {
            setMobileOpen(false);
            trackEvent("nav_click", { target: "home_logo" });
          }}
        >
          <RRGamesLogo variant="header" />
        </Link>

        {/* Desktop Navigation: Home, Studio, Games (Dropdown), Upcoming Releases, News, Contact */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          <Link
            href="/#home"
            onClick={() => trackEvent("nav_click", { target: "home" })}
            className={`text-[13px] font-medium tracking-[0.04em] transition-colors ${
              pathname === "/"
                ? "text-white"
                : "text-corp-muted hover:text-corp-ink"
            }`}
          >
            Home
          </Link>

          <Link
            href="/studio"
            onClick={() => trackEvent("nav_click", { target: "studio" })}
            className={`text-[13px] font-medium tracking-[0.04em] transition-colors ${
              pathname === "/studio"
                ? "text-white underline decoration-corp-silver underline-offset-8"
                : "text-corp-muted hover:text-corp-ink"
            }`}
          >
            Studio
          </Link>

          {/* Games Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={gamesMenuOpen}
              aria-haspopup="menu"
              onClick={() => setGamesMenuOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 text-[13px] font-medium tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:text-corp-ink ${
                pathname?.startsWith("/games")
                  ? "text-white underline decoration-corp-silver underline-offset-8"
                  : "text-corp-muted hover:text-corp-ink"
              }`}
            >
              <span>Games</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  gamesMenuOpen ? "rotate-180 text-corp-ink" : ""
                }`}
              />
            </button>

            {gamesMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-80 border border-corp-border bg-corp-surface shadow-2xl shadow-black/60"
              >
                <div className="border-b border-corp-border bg-corp-navy/50 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-corp-muted">
                  Published &amp; Upcoming Titles
                </div>
                <div className="divide-y divide-corp-border">
                  {STUDIO_GAMES.map((game) => (
                    <Link
                      key={game.slug}
                      href={game.href}
                      role="menuitem"
                      onClick={() => {
                        setGamesMenuOpen(false);
                        trackEvent("backrooms_card_click", {
                          source: "nav_dropdown",
                          game: game.slug,
                        });
                      }}
                      className="group flex items-start justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-corp-navy/60"
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-corp-ink group-hover:text-white">
                          {game.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
                          {game.status} &middot; {game.genre}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-corp-muted group-hover:text-corp-ink" />
                    </Link>
                  ))}
                </div>
                <div className="border-t border-corp-border bg-corp-bg/80 px-4 py-2.5">
                  <Link
                    href="/games"
                    role="menuitem"
                    onClick={() => setGamesMenuOpen(false)}
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-silver hover:text-white"
                  >
                    View Full Studio Portfolio &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#featured-game"
            onClick={() =>
              trackEvent("nav_click", { target: "upcoming_releases" })
            }
            className="text-[13px] font-medium tracking-[0.04em] text-corp-muted transition-colors hover:text-corp-ink"
          >
            Upcoming Release
          </Link>

          <Link
            href="/news"
            onClick={() => trackEvent("nav_click", { target: "news" })}
            className={`text-[13px] font-medium tracking-[0.04em] transition-colors ${
              pathname === "/news"
                ? "text-white underline decoration-corp-silver underline-offset-8"
                : "text-corp-muted hover:text-corp-ink"
            }`}
          >
            News
          </Link>

          <Link
            href="/contact"
            onClick={() => trackEvent("contact_click", { source: "header_nav" })}
            className={`text-[13px] font-medium tracking-[0.04em] transition-colors ${
              pathname === "/contact"
                ? "text-white underline decoration-corp-silver underline-offset-8"
                : "text-corp-muted hover:text-corp-ink"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Compact official social row + featured title CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <SiteSocialLinks
            className="flex items-center gap-0.5"
            source="header_social_row"
          />
          <Link
            href="/games/backrooms-lost-in-time"
            onClick={() =>
              trackEvent("backrooms_card_click", { source: "header_cta" })
            }
            className="inline-flex items-center gap-1.5 border border-corp-navy-accent bg-corp-navy px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-corp-ink transition-colors hover:border-corp-silver hover:bg-corp-navy-accent"
          >
            <span>Featured: Backrooms</span>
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
          className="inline-flex lg:hidden h-9 w-9 items-center justify-center border border-corp-border text-corp-ink hover:border-corp-silver"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-corp-border bg-corp-surface px-4 pb-6 pt-4"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-corp-border/70"
          >
            <Link
              href="/#home"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm font-medium text-corp-muted hover:text-corp-ink"
            >
              Home
            </Link>
            <Link
              href="/studio"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm font-medium text-corp-muted hover:text-corp-ink"
            >
              Studio
            </Link>
            <div className="py-3 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                Games
              </p>
              {STUDIO_GAMES.map((game) => (
                <Link
                  key={game.slug}
                  href={game.href}
                  onClick={() => {
                    setMobileOpen(false);
                    trackEvent("backrooms_card_click", {
                      source: "mobile_menu",
                      game: game.slug,
                    });
                  }}
                  className="flex items-center justify-between border border-corp-border bg-corp-navy/50 px-3.5 py-2.5 text-sm font-medium text-corp-ink"
                >
                  <span>{game.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-corp-silver" />
                </Link>
              ))}
            </div>
            <Link
              href="/#featured-game"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm font-medium text-corp-muted hover:text-corp-ink"
            >
              Upcoming Release
            </Link>
            <Link
              href="/news"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm font-medium text-corp-muted hover:text-corp-ink"
            >
              News
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm font-medium text-corp-muted hover:text-corp-ink"
            >
              Contact
            </Link>
            <div className="pt-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted">
                Official Channels
              </p>
              <SiteSocialLinks
                className="flex items-center gap-1"
                source="mobile_header_social_row"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
