"use client";

import type { RefObject } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { OliveBranchBotanical } from "@/components/olive-branch-botanical";

export function ReservationBackdrop({
  videoRef,
  onPlay,
  onPause,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
  onPlay: () => void;
  onPause: () => void;
}) {
  return (
    <>
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/reservation-bg-poster.jpg"
          alt="Gibran & Co. candlelit fine dining room"
          fill
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-right lg:object-center transition-transform duration-1000"
        />

        <video
          ref={videoRef}
          src="/video/reservation-bg.mp4"
          poster="/images/reservation-bg-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onPlay={onPlay}
          onPause={onPause}
          className="absolute inset-0 h-full w-full object-cover object-right lg:object-center transform-gpu [backface-visibility:hidden] transition-opacity duration-700 ease-in-out opacity-100"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#172316] via-[#172316]/90 to-[#172316]/20 hidden lg:block" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172316] via-[#172316]/92 to-[#172316]/75 lg:hidden" />
      </div>

      <motion.div
        animate={{ y: [0, 8, 0], rotate: [2, 3.5, 2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        className="pointer-events-none absolute top-[34%] -left-10 sm:-left-16 md:-left-20 lg:-left-24 xl:-left-28 z-0 select-none opacity-20 sm:opacity-30 md:opacity-40 transition-opacity duration-700"
      >
        <OliveBranchBotanical
          variant="cascade-left"
          className="w-32 h-[180px] sm:w-64 sm:h-[360px] md:w-[380px] md:h-[530px] lg:w-[460px] lg:h-[640px] xl:w-[520px] xl:h-[720px]"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0], rotate: [8, 9.5, 8] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="pointer-events-none absolute -top-1 -right-3 xs:-right-2 sm:-top-3 sm:right-[6%] md:-top-4 md:right-[10%] lg:-top-5 lg:right-[13%] xl:-top-6 xl:right-[15%] z-0 select-none opacity-30 sm:opacity-35 md:opacity-40 transition-opacity duration-700"
      >
        <OliveBranchBotanical
          variant="drape"
          className="h-28 w-24 xs:h-32 xs:w-28 sm:h-64 sm:w-52 md:h-[400px] md:w-[320px] lg:h-[480px] lg:w-[380px] xl:h-[540px] xl:w-[420px]"
        />
      </motion.div>
    </>
  );
}
