import React from "react";
import Image from "next/image";
import { BRAND_ASSETS } from "@/data/branding";

interface RRGamesLogoProps {
  variant?: "header" | "compact" | "monogram" | "footer" | "hero-lockup";
  tone?: "dark" | "light";
  className?: string;
}

export function RRGamesLogo({
  variant = "header",
  tone = "dark",
  className = "",
}: RRGamesLogoProps) {
  const primaryText = tone === "light" ? "text-blit-ink" : "text-corp-ink";
  const accentText =
    tone === "light" ? "text-blit-blue" : "text-corp-silver";
  const subText =
    tone === "light" ? "text-blit-grey" : "text-corp-muted";

  if (variant === "monogram") {
    return (
      <Image
        src={BRAND_ASSETS.flatMonogramSvg}
        alt="R&R Games Monogram"
        width={40}
        height={40}
        unoptimized
        className={className || "h-9 w-9"}
      />
    );
  }

  if (variant === "compact") {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <Image
          src={BRAND_ASSETS.flatMonogramSvg}
          alt=""
          width={22}
          height={22}
          unoptimized
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
        />
        <span
          className={`font-display text-xs font-bold tracking-[0.16em] uppercase ${primaryText}`}
        >
          R&amp;R <span className={accentText}>GAMES</span>
        </span>
      </span>
    );
  }

  if (variant === "hero-lockup") {
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        <Image
          src={BRAND_ASSETS.monogramSvg}
          alt="R&R Games Studio Emblem"
          width={52}
          height={52}
          priority
          unoptimized
          className="h-12 w-12 shrink-0 sm:h-13 sm:w-13"
        />
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-xl font-bold tracking-[0.16em] uppercase sm:text-2xl ${primaryText}`}
          >
            R&amp;R <span className={accentText}>GAMES</span>
          </span>
          <span
            className={`mt-1.5 font-mono text-[10px] uppercase tracking-[0.22em] ${subText}`}
          >
            Independent Game Studio
          </span>
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <Image
          src={BRAND_ASSETS.flatMonogramSvg}
          alt="R&R Games Emblem"
          width={40}
          height={40}
          unoptimized
          className="h-9 w-9 shrink-0"
        />
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-base font-bold tracking-[0.16em] uppercase ${primaryText}`}
          >
            R&amp;R <span className={accentText}>GAMES</span>
          </span>
          <span
            className={`mt-1 font-mono text-[9.5px] uppercase tracking-[0.2em] ${subText}`}
          >
            Development &amp; Publishing
          </span>
        </div>
      </div>
    );
  }

  // Default: flat crisp corporate header variant
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={BRAND_ASSETS.flatMonogramSvg}
        alt="R&R Games Emblem"
        width={34}
        height={34}
        priority
        unoptimized
        className="h-8 w-8 shrink-0"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-sm font-bold tracking-[0.16em] uppercase ${primaryText}`}
        >
          R&amp;R <span className={accentText}>GAMES</span>
        </span>
        <span
          className={`mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] ${subText}`}
        >
          Studio
        </span>
      </div>
    </div>
  );
}
