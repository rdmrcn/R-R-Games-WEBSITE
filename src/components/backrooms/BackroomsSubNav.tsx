"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { BRAND_ASSETS } from "@/data/branding";

const SECTION_LINKS = [
  { id: "about-game", label: "About", href: "#about-game" },
  { id: "story", label: "Story", href: "#story" },
  { id: "features", label: "Gameplay", href: "#features" },
  { id: "levels", label: "Levels", href: "#levels" },
  { id: "entities", label: "Entities", href: "#entities" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "archive", label: "Archive", href: "#archive" },
  { id: "teaser", label: "Teaser", href: "#teaser" },
  { id: "steam-wishlist", label: "Steam", href: "#steam-wishlist" },
  { id: "early-access", label: "Research List", href: "#early-access" },
];

export function BackroomsSubNav() {
  const [activeId, setActiveId] = useState<string>("about-game");
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);

      const offset = 160;
      let current = SECTION_LINKS[0].id;
      for (const sec of SECTION_LINKS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="sticky top-16 z-40 border-b border-blit-dark-rule bg-blit-charcoal/95 text-blit-paper backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 overflow-x-auto no-scrollbar px-4 py-2 sm:px-6 lg:px-10">
        <div className="flex shrink-0 items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-corp-muted transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>R&amp;R Games</span>
          </Link>
          <span className="h-4 w-px bg-blit-dark-rule" aria-hidden="true" />
          <a href="#top" className="inline-flex items-center">
            <Image
              src={BRAND_ASSETS.blitLogoNavSvg}
              alt="Backrooms: Lost In Time"
              width={185}
              height={30}
              unoptimized
              className="h-7 w-auto"
            />
          </a>
        </div>

        <nav
          aria-label="Backrooms: Lost In Time sections"
          className="flex items-center gap-5"
        >
          {SECTION_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`shrink-0 py-1 font-mono text-[11px] uppercase tracking-[0.13em] transition-colors ${
                  isActive
                    ? "text-blit-yellow font-medium"
                    : "text-corp-muted hover:text-blit-ivory"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-blit-black" aria-hidden="true">
        <div
          className="h-full bg-blit-yellow transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
