"use client";

import React, { useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

export function BackroomsTeaserSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const handleTogglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      if (video.ended) {
        video.currentTime = 0;
      }
      video.muted = isMuted;
      try {
        await video.play();
        setIsPlaying(true);
        setHasStarted(true);
      } catch {
        // Fallback: start muted if browser autoplay policy blocks sound
        video.muted = true;
        setIsMuted(true);
        await video.play();
        setIsPlaying(true);
        setHasStarted(true);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleReplay = async () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = isMuted;
    await video.play();
    setIsPlaying(true);
    setHasStarted(true);
  };

  return (
    <section
      id="teaser"
      className="border-t border-blit-dark-rule bg-[#0b0b09] py-20 text-blit-ivory sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 border-b border-blit-dark-rule pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blit-yellow">
              Short Teaser Intro // 00:22 &middot; Sound On
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Containment Gate Malfunction
            </h2>
          </div>
          <p className="md:col-span-5 text-sm leading-relaxed text-corp-muted">
            A 22-second concept teaser with sound following two M.E.G. hazmat
            researchers crossing into the Yellow Rooms as the steel containment
            gate malfunctions, locks shut, and traps them inside.
          </p>
        </div>

        {/* Archival Cinema Player Frame */}
        <div className="mt-10 border border-blit-dark-rule bg-blit-black">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blit-dark-rule bg-blit-charcoal px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-blit-yellow">
              TAPE // LAB-07 GATE MALFUNCTION &mdash; BLIT
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 text-blit-ivory transition-colors hover:text-blit-yellow"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1 text-corp-muted transition-colors hover:text-blit-ivory"
                aria-label="Replay teaser video"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Replay</span>
              </button>
              <button
                type="button"
                onClick={handleToggleMute}
                className="inline-flex items-center gap-1 text-corp-muted transition-colors hover:text-blit-ivory"
                aria-label={isMuted ? "Unmute teaser audio" : "Mute teaser audio"}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Muted</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-blit-yellow" />
                    <span className="hidden sm:inline">Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="relative aspect-video w-full overflow-hidden bg-black">
            <video
              ref={videoRef}
              src="/media/blit-teaser-intro.mp4?v=2"
              poster="/media/blit-teaser-poster.webp?v=2"
              controls
              playsInline
              preload="metadata"
              onPlay={() => {
                setIsPlaying(true);
                setHasStarted(true);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onVolumeChange={(e) => {
                const el = e.currentTarget;
                setIsMuted(el.muted || el.volume === 0);
              }}
              className="h-full w-full object-cover"
            >
              Your browser does not support HTML5 video playback.
            </video>

            {/* Clean Editorial Center Play Trigger Before First Playback */}
            {!hasStarted && !isPlaying && (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label="Play 22-second Backrooms: Lost In Time teaser with sound"
                className="group absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blit-yellow"
              >
                <span className="flex items-center gap-3 border border-blit-yellow/80 bg-[#0b0b09]/90 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-blit-yellow transition-colors group-hover:bg-blit-yellow group-hover:text-blit-black">
                  <Play className="h-4 w-4 fill-current" />
                  <span>Play Teaser With Sound (00:22)</span>
                </span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-blit-dark-rule bg-blit-charcoal px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-corp-muted">
            <span>
              Concept Teaser Intro &middot; M.E.G. Containment Gate Malfunction
              (Paused Until Started)
            </span>
            <span className="text-blit-yellow">BLIT // R&amp;R GAMES</span>
          </div>
        </div>
      </div>
    </section>
  );
}
