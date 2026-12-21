"use client";

import { motion } from "framer-motion";
import { PlayIcon, PauseIcon } from "@/components/icons";
import { EASE_EDITORIAL } from "@/components/motion-primitives";

export function ReservationPlayButton({
  isPlayingBgVideo,
  onToggle,
}: {
  isPlayingBgVideo: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="relative hidden lg:col-span-6 lg:flex xl:col-span-7 h-full min-h-[460px] flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.48, ease: EASE_EDITORIAL }}
        className="flex flex-col items-center gap-3"
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggle}
          aria-label={isPlayingBgVideo ? "Pause background atmosphere motion" : "Play background atmosphere motion"}
          className={`group relative z-20 flex h-20 w-20 items-center justify-center rounded-full border backdrop-blur-md shadow-2xl transition-all duration-300 ${
            isPlayingBgVideo
              ? "border-[#6d7835] bg-[#6d7835] ring-4 ring-[#6d7835]/40 text-white"
              : "border-[#6d7835] bg-[#6d7835] text-white hover:bg-[#5b642c] hover:border-[#5b642c]"
          }`}
        >
          {!isPlayingBgVideo && (
            <span className="absolute inset-0 rounded-full bg-[#6d7835]/40 animate-ping" />
          )}
          {isPlayingBgVideo ? (
            <PauseIcon className="h-7 w-7 fill-white" />
          ) : (
            <PlayIcon className="h-7 w-7 fill-white translate-x-0.5 transition-transform group-hover:scale-110" />
          )}
        </motion.button>
      </motion.div>
    </div>
  );
}
