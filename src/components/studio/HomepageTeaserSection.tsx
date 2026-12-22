"use client";

import React, { useRef, useState } from "react";
import { Play } from "lucide-react";

const TEASER_SRC = "/media/blit-homepage-teaser.mp4";
const TEASER_POSTER = "/media/blit-homepage-teaser-poster.webp";

/**
 * Homepage cinematic teaser. Sits at the bottom of `/`, after contact,
 * immediately above the site footer. Playback stays paused until a click or tap.
 */
export function HomepageTeaserSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const startPlayback = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      await video.play();
      setStarted(true);
    } catch {
      // Browser blocked playback; keep the play control visible.
    }
  };

  return (
    <section
      id="teaser"
      className="scroll-mt-24 border-t border-white/[0.08] bg-[#08090c] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/[0.09] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-corp-silver">
              07 // Cinematic Teaser
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Backrooms: Lost In Time
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-corp-muted">
            Official teaser footage. Press play to start. The clip stays paused
            until you choose to watch.
          </p>
        </div>

        <div className="overflow-hidden border border-white/[0.12] bg-[#0b0d12] shadow-[0_0_0_1px_rgba(200,207,217,0.04)]">
          <div className="flex flex-col gap-1 border-b border-white/[0.1] bg-[#10131a] px-3.5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-corp-silver sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:text-xs">
            <span className="truncate">
              MEDIA_PLAYER.EXE &mdash; BLIT TEASER // TERMINAL 07
            </span>
            <span className="shrink-0 text-[#d9c378]">
              {started ? "STATE: PLAYBACK" : "STATE: PAUSED"}
            </span>
          </div>

          <div className="relative aspect-video w-full bg-black">
            <video
              ref={videoRef}
              className="h-full w-full bg-black object-contain"
              src={TEASER_SRC}
              poster={TEASER_POSTER}
              preload="metadata"
              playsInline
              autoPlay={false}
              muted={false}
              loop={false}
              controls={started}
              onPlay={() => setStarted(true)}
              onEnded={() => setStarted(false)}
            >
              Your browser does not support HTML5 video playback.
            </video>

            {!started && (
              <button
                type="button"
                onClick={startPlayback}
                aria-label="Play Backrooms: Lost In Time teaser"
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/45 transition-colors hover:bg-black/35"
              >
                <span className="inline-flex h-16 w-16 items-center justify-center border border-white/70 bg-[#090b0f]/90 text-white shadow-[0_0_24px_rgba(0,0,0,0.45)] sm:h-20 sm:w-20">
                  <Play className="ml-1 h-8 w-8 fill-current sm:h-9 sm:w-9" />
                </span>
                <span className="border border-white/20 bg-[#090b0f]/85 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  Play Teaser
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
