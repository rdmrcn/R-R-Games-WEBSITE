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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080807]/95 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="retro-window relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="retro-titlebar flex items-center justify-between gap-2 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="border border-[#f3de8a]/50 bg-[#1a2c47] px-1.5 py-0.5 text-[9px] text-[#f3de8a]">
              {asset.category}
            </span>
            <p className="truncate">
              IMAGE_VIEWER.EXE &mdash; {asset.title} ({asset.width}&times;
              {asset.height})
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {hasMultiple && (
              <span className="text-[10px] text-[#d6e4f7]">
                [{activeIndex + 1}/{assets.length}]
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="retro-btn inline-flex h-6 w-6 items-center justify-center p-0"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-[280px] flex-1 items-center justify-center bg-[#090a08] p-2 sm:p-4">
          <div className="retro-inset-dark relative h-[58vh] w-full bg-black sm:h-[66vh]">
            <Image
              src={asset.src}
              alt={asset.alt}
              fill
              sizes="(max-width: 1280px) 96vw, 1024px"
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
                className="retro-btn absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % assets.length)}
                aria-label="Next screenshot"
                className="retro-btn absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[#6e6857] bg-[#e6dfc9] px-3.5 py-2.5 text-[#171612] sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-[#25231c]">
            {asset.caption}
          </p>
          <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#544f42]">
            IN-GAME CAPTURE &middot; ESC TO CLOSE
          </span>
        </div>
      </div>
    </div>
  );
}
