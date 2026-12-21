"use client";

import { motion, AnimatePresence } from "framer-motion";

export function AtmosphereModal({
  isExpanded,
  isPlaying,
  onClose,
  onTogglePlay,
}: {
  isExpanded: boolean;
  isPlaying: boolean;
  onClose: () => void;
  onTogglePlay: () => void;
}) {
  return (
    <AnimatePresence>
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#161D15] p-8 text-center text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C5A880]">
              Atmospheric Soundscape
            </span>
            <h3 className="font-serif text-3xl font-normal text-white mt-2">
              The Kitchen Artistry
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-white/70">
              Immerse yourself in the ambient harmony of our kitchen: the quiet sizzle of olive wood embers, copper rakwehs, and gentle courtyard melodies designed for an unhurried dining experience.
            </p>

            <div className="my-8 flex items-center justify-center gap-1.5 h-12">
              {[...Array(24)].map((_, i) => (
                <motion.span
                  key={i}
                  animate={
                    isPlaying
                      ? {
                          height: [8, 16 + (i % 6) * 5, 10, 24 + ((i * 3) % 12), 8],
                        }
                      : { height: 6 }
                  }
                  transition={{
                    repeat: Infinity,
                    duration: 1.2 + (i % 5) * 0.2,
                    ease: "easeInOut",
                  }}
                  className="w-1 rounded-full bg-[#C5A880]"
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={onTogglePlay}
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#181F17] hover:bg-[#C5A880] hover:text-white transition-all"
              >
                {isPlaying ? "Pause Soundscape" : "Play Soundscape"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
