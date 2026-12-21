"use client";

import { useState } from "react";
import { useAtmosphereAudio } from "./use-atmosphere-audio";
import { AtmosphereModal } from "./atmosphere-modal";

export function AtmospherePlayer() {
  const {
    isPlaying,
    currentTime,
    duration,
    isMuted,
    setCurrentTime,
    setIsMuted,
    togglePlay,
  } = useAtmosphereAudio();
  const [isExpanded, setIsExpanded] = useState(false);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const progressPercent = (currentTime / duration) * 100;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const clamped = Math.max(0, Math.min(1, pos));
    setCurrentTime(Math.floor(clamped * duration));
  };

  return (
    <>
      <div className="w-full pt-4 pb-2">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-full bg-[#181F17] px-4 py-2.5 text-white shadow-xl border border-white/10 sm:gap-4 sm:px-6 sm:py-3">
          {/* Play/Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause audio atmosphere" : "Play audio atmosphere"}
            className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#181F17] transition-all hover:scale-105 hover:bg-[#F2ECE0] sm:h-9 sm:w-9"
          >
            {isPlaying ? (
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg className="h-3.5 w-3.5 fill-current translate-x-0.5" viewBox="0 0 24 24">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </button>

          {/* Title & Time */}
          <div className="flex flex-col min-w-0 sm:flex-row sm:items-center sm:gap-3">
            <span className="truncate text-xs font-semibold tracking-wide text-[#FAF8F5]">
              Atmosphere: The Kitchen Artistry
            </span>
            <span className="text-[10px] tabular-nums text-white/50 tracking-wider">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Progress Scrubber */}
          <div
            onClick={handleSeek}
            role="slider"
            aria-valuemin={0}
            aria-valuemax={duration}
            aria-valuenow={currentTime}
            tabIndex={0}
            className="group relative flex-1 h-3 flex items-center cursor-pointer min-w-[70px] sm:min-w-[120px]"
          >
            <div className="h-1 w-full rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full bg-[#C5A880] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            {/* Scrubber Knob */}
            <div
              className="absolute h-2.5 w-2.5 rounded-full bg-[#C5A880] shadow -translate-x-1/2 transition-all opacity-90 group-hover:scale-125"
              style={{ left: `${progressPercent}%` }}
            />
          </div>

          {/* Volume Button */}
          <button
            type="button"
            onClick={() => setIsMuted(!isMuted)}
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            className="p-1 text-white/70 hover:text-white transition-colors"
          >
            {isMuted ? (
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6.75L3.75 9H2.25A1.5 1.5 0 00.75 10.5v3A1.5 1.5 0 002.25 15h1.5l5.25 3.75V5.25z" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.757 3.63 8.25 4.51 8.25H6.75z" />
              </svg>
            )}
          </button>

          {/* Expand / Visualizer Mode Button */}
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            aria-label="View Atmosphere Artistry modal"
            className="p-1 text-white/70 hover:text-white transition-colors"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
            </svg>
          </button>
        </div>
      </div>

      {/* Ambient Soundscape Overlay */}
      <AtmosphereModal
        isExpanded={isExpanded}
        isPlaying={isPlaying}
        onClose={() => setIsExpanded(false)}
        onTogglePlay={togglePlay}
      />
    </>
  );
}
