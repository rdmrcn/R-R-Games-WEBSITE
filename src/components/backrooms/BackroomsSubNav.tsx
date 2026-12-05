import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RRGamesLogo } from "@/components/brand/RRGamesLogo";

const SECTION_LINKS = [
  { label: "Story", href: "#about-game" },
  { label: "Gameplay", href: "#features" },
  { label: "Levels", href: "#levels" },
  { label: "Entities", href: "#entities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Archive", href: "#archive" },
  { label: "Early Release", href: "#early-access" },
];

export function BackroomsSubNav() {
  return (
    <div className="border-b border-archive-dark-rule bg-archive-dark-panel text-studio-muted">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 overflow-x-auto no-scrollbar px-4 py-2.5 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-archive-ochre transition-colors hover:text-studio-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <RRGamesLogo variant="compact" />
        </Link>

        <nav
          aria-label="Backrooms: Lost In Time sections"
          className="flex items-center gap-6"
        >
          {SECTION_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-studio-muted transition-colors hover:text-archive-ochre"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
