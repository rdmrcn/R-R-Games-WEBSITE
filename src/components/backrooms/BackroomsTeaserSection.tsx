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
    <section id="teaser" className="scroll-mt-32 retro-window">
      {/* Classic Retro Media Player Window Chrome */}
      <div className="retro-titlebar-dark flex items-center justify-between gap-2 px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
        <span className="truncate">
          MEDIA_PLAYER.EXE &mdash; TAPE // LAB-07 GATE MALFUNCTION (00:22)
        </span>
        <span className="flex shrink-0 gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
          <span className="retro-win-btn">×</span>
        </span>
      </div>

      <div className="bg-[#d6d0bc] p-3 text-[#151410] sm:p-4">
        {/* Heading + Description Strip */}
        <div className="retro-inset mb-3 flex flex-col justify-between gap-2 bg-[#f3ede0] p-3 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a5b14]">
              SHORT TEASER INTRO // 00:22 &middot; SOUND ON &middot; PAUSED UNTIL STARTED
            </p>
            <h2 className="mt-0.5 font-mono text-lg font-bold text-[#14130f] sm:text-xl">
              Containment Gate Malfunction
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#38352b]">
            Two M.E.G. hazmat researchers cross into the Yellow Rooms as the
            steel containment gate malfunctions, locks shut, and traps them
            inside.
          </p>
        </div>

        {/* Classic LCD Deck Readout Bar */}
        <div className="retro-inset-dark mb-2 flex flex-wrap items-center justify-between gap-2 bg-[#0d120e] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em]">
          <span className="text-[#e6c96c]">
            TAPE // LAB-07 GATE MALFUNCTION &mdash; BLIT
          </span>
          <span className="text-[#a5d199]">
            STATE: {isPlaying ? "PLAYING" : "PAUSED"} &middot; AUDIO:{" "}
            {isMuted ? "MUTED" : "SOUND ON"}
          </span>
        </div>

        {/* Sunken Video Monitor Viewport */}
        <div className="retro-inset-dark relative aspect-video w-full overflow-hidden bg-black p-1">
          <div className="relative h-full w-full overflow-hidden bg-black">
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

            {/* Classic Beveled Center Play Button (Strictly Paused Until Clicked) */}
            {!hasStarted && !isPlaying && (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label="Play 22-second Backrooms: Lost In Time teaser with sound"
                className="group absolute inset-0 flex items-center justify-center bg-black/35 transition-colors hover:bg-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c96c]"
              >
                <span className="retro-btn-yellow flex items-center gap-2.5 px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em]">
                  <Play className="h-4 w-4 fill-current" />
                  <span>Play Teaser With Sound (00:22)</span>
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Classic Tactile 3D Deck Transport Controls */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="retro-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5"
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
              className="retro-btn inline-flex items-center gap-1.5 px-3 py-1.5"
              aria-label="Replay teaser video"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              className="retro-btn inline-flex items-center gap-1.5 px-3 py-1.5"
              aria-label={isMuted ? "Unmute teaser audio" : "Mute teaser audio"}
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#8f2d14]" />
                  <span>Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#18355c]" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </div>

          <div className="retro-inset px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#3f3c31]">
            CONCEPT TEASER INTRO &middot; BLIT // R&amp;R GAMES
          </div>
        </div>
      </div>
    </section>
  );
}
