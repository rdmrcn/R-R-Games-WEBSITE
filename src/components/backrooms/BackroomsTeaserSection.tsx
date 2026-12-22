"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, VolumeX } from "lucide-react";

const TEASER_SRC = "/media/blit-homepage-teaser.mp4";
const TEASER_POSTER = "/media/blit-homepage-teaser-poster.webp";

function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Retro M.E.G. Media Player slot at the bottom of the Backrooms page.
 * The archival teaser stays paused until the visitor presses Play.
 */
export function BackroomsTeaserSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const sync = () => {
      setPlaying(!video.paused && !video.ended);
      setCurrentTime(video.currentTime);
      setDuration(video.duration || 0);
      setMuted(video.muted);
    };

    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    video.addEventListener("ended", sync);
    video.addEventListener("timeupdate", sync);
    video.addEventListener("loadedmetadata", sync);
    video.addEventListener("volumechange", sync);
    sync();

    return () => {
      video.removeEventListener("play", sync);
      video.removeEventListener("pause", sync);
      video.removeEventListener("ended", sync);
      video.removeEventListener("timeupdate", sync);
      video.removeEventListener("loadedmetadata", sync);
      video.removeEventListener("volumechange", sync);
    };
  }, []);

  const playClip = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
    } catch {
      // Keep the paused CRT state if the browser blocks playback.
    }
  };

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      if (video.ended) video.currentTime = 0;
      await playClip();
      return;
    }
    video.pause();
  };

  const replayClip = async () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    await playClip();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const deckState = playing
    ? "STATE: PLAYBACK · TAPE RUNNING"
    : "STATE: PAUSED · TAPE MOUNTED";

  return (
    <section id="teaser" className="scroll-mt-56 retro-window">
      <div className="retro-titlebar-dark flex items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] sm:text-sm">
        <span className="truncate">
          MEDIA_PLAYER.EXE &mdash; TAPE // ARCHIVAL VIDEO SLOT [BLIT TEASER]
        </span>
        <span className="flex shrink-0 gap-0.5" aria-hidden="true">
          <span className="retro-win-btn">_</span>
          <span className="retro-win-btn">□</span>
          <span className="retro-win-btn">×</span>
        </span>
      </div>

      <div className="bg-[#d6d0bc] p-3.5 text-[#151410] sm:p-5">
        <div className="retro-inset mb-3.5 flex flex-col justify-between gap-3 bg-[#f3ede0] p-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#8f2d14]">
              VIDEO ARCHIVE SLOT // STATUS: TAPE MOUNTED
            </p>
            <h2 className="mt-1 font-mono text-2xl font-bold text-[#14130f] sm:text-[1.75rem]">
              Teaser Footage
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#38352b]">
            Official <strong>Backrooms: Lost In Time</strong> archival teaser.
            The tape stays paused until you press Play.
          </p>
        </div>

        <div className="retro-inset-dark mb-2.5 flex flex-wrap items-center justify-between gap-2 bg-[#0d120e] px-3.5 py-2.5 font-mono text-[13px] uppercase tracking-[0.12em]">
          <span className="text-[#e6c96c]">
            TAPE // ARCHIVAL CLIP SLOT &mdash; BLIT
          </span>
          <span className={playing ? "text-[#d9c378]" : "text-[#e6c96c]"}>
            {deckState}
          </span>
        </div>

        <div className="retro-inset-dark retro-crt-scanlines relative aspect-video w-full overflow-hidden bg-[#080a09]">
          <video
            ref={videoRef}
            className="h-full w-full bg-black object-contain"
            src={TEASER_SRC}
            poster={TEASER_POSTER}
            preload="metadata"
            playsInline
            autoPlay={false}
            muted={muted}
            loop={false}
            onClick={togglePlay}
          >
            Your browser does not support HTML5 video playback.
          </video>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em]">
            <button
              type="button"
              onClick={togglePlay}
              className="retro-btn inline-flex items-center gap-2 px-4 py-2"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{playing ? "Pause" : "Play"}</span>
            </button>

            <button
              type="button"
              onClick={replayClip}
              className="retro-btn inline-flex items-center gap-2 px-4 py-2"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="retro-btn inline-flex items-center gap-2 px-4 py-2"
            >
              <VolumeX className="h-4 w-4" />
              <span>No Audio</span>
            </button>
          </div>

          <div className="retro-inset px-3.5 py-2 font-mono text-xs uppercase tracking-[0.1em] text-[#3f3c31]">
            TIMECODE: {formatTimecode(currentTime)} / {formatTimecode(duration)}{" "}
            &middot; BLIT // R&amp;R GAMES
          </div>
        </div>
      </div>
    </section>
  );
}
