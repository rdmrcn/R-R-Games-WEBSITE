"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GameAsset } from "@/data/assets";

interface ImageLightboxProps {
  assets: GameAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function ImageLightbox({
  assets,
  activeIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && assets[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && assets.length > 1) {
        onNavigate((activeIndex + 1) % assets.length);
      } else if (event.key === "ArrowLeft" && assets.length > 1) {
        onNavigate((activeIndex - 1 + assets.length) % assets.length);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, assets.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const asset = assets[activeIndex];
  const hasMultiple = assets.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot preview: ${asset.title}`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090908]/95 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-archive-dark-rule bg-archive-dark"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Archival Bar */}
        <div className="flex items-center justify-between border-b border-archive-dark-rule bg-archive-dark-panel px-4 py-3">
          <div className="flex items-center gap-3 min-w-0 font-mono text-xs">
            <span className="border border-archive-ochre/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-archive-ochre">
              {asset.category}
            </span>
            <p className="truncate font-medium text-studio-ink">
              {asset.title}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            {hasMultiple && (
              <span className="font-mono text-xs text-studio-muted">
                {activeIndex + 1} / {assets.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="inline-flex h-8 w-8 items-center justify-center border border-archive-dark-rule text-studio-ink transition-colors hover:border-archive-ochre hover:text-archive-ochre"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Unobstructed Full Image Stage */}
        <div className="relative flex min-h-[280px] flex-1 items-center justify-center bg-[#080807] p-2 sm:p-5">
          <div className="relative h-[60vh] w-full sm:h-[68vh]">
            <Image
              src={asset.src}
              alt={asset.alt}
              fill
              sizes="(max-width: 1280px) 96vw, 1152px"
              className="object-contain"
              priority
            />
          </div>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + assets.length) % assets.length)
                }
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-archive-dark-rule bg-archive-dark/90 text-studio-ink transition-colors hover:border-archive-ochre hover:text-archive-ochre"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % assets.length)}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-archive-dark-rule bg-archive-dark/90 text-studio-ink transition-colors hover:border-archive-ochre hover:text-archive-ochre"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption Bar */}
        <div className="flex flex-col justify-between gap-2 border-t border-archive-dark-rule bg-archive-dark-panel px-4 py-3 sm:flex-row sm:items-center sm:px-5">
          <p className="text-xs leading-relaxed text-studio-ink/85 sm:text-sm">
            {asset.caption}
          </p>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-studio-muted">
            In-Game Capture &middot; ESC to close
          </span>
        </div>
      </div>
    </div>
  );
}
