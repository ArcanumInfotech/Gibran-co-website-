"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryItem } from "@/lib/gallery-data";

export function GalleryLightbox({
  selectedItem,
  selectedIndex,
  totalItems,
  onClose,
  onPrev,
  onNext,
}: {
  selectedItem: GalleryItem | null;
  selectedIndex: number;
  totalItems: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  return (
    <AnimatePresence>
      {selectedItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 backdrop-blur-sm sm:p-8"
          onClick={onClose}
        >
          <div
            className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-4 py-4 text-white/70 sm:px-6 sm:py-5"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono text-xs tracking-widest text-[#C5A880]">
              {String(selectedIndex + 1).padStart(2, "0")} /{" "}
              {String(totalItems).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 sm:bg-transparent text-white/70 transition-colors hover:bg-white/20 hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 sm:h-auto sm:w-auto items-center justify-center rounded-full bg-black/40 sm:bg-transparent p-2 text-white/80 transition-colors hover:bg-black/60 hover:text-white sm:left-6"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 sm:h-6 sm:w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 sm:h-auto sm:w-auto items-center justify-center rounded-full bg-black/40 sm:bg-transparent p-2 text-white/80 transition-colors hover:bg-black/60 hover:text-white sm:right-6"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 sm:h-6 sm:w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <motion.div
            key={selectedItem.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50 || info.velocity.x < -400) {
                onNext();
              } else if (info.offset.x > 50 || info.velocity.x > 400) {
                onPrev();
              }
            }}
            onTouchStart={(e) => {
              const t = e.touches[0];
              if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={(e) => {
              const start = touchStartRef.current;
              const t = e.changedTouches[0];
              touchStartRef.current = null;
              if (!start || !t) return;
              const dx = t.clientX - start.x;
              const dy = t.clientY - start.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
                if (dx < 0) onNext();
                else onPrev();
              }
            }}
            className="relative flex max-h-[85vh] max-w-[92vw] sm:max-w-4xl flex-col items-center justify-center px-2 touch-pan-y select-none"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedItem.isVideo && selectedItem.videoSrc ? (
              <div className="relative max-h-[68vh] sm:max-h-[75vh] w-auto max-w-full overflow-hidden rounded-lg shadow-2xl bg-black">
                <video
                  key={selectedItem.videoSrc}
                  src={selectedItem.videoSrc}
                  poster={selectedItem.src}
                  controls
                  autoPlay
                  playsInline
                  loop
                  className="max-h-[68vh] sm:max-h-[75vh] w-auto max-w-full rounded-lg object-contain bg-black"
                />
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={selectedItem.src}
                alt={selectedItem.headline}
                draggable={false}
                className="max-h-[68vh] sm:max-h-[75vh] w-auto max-w-full rounded object-contain shadow-2xl pointer-events-none"
              />
            )}

            <div className="mt-3 sm:mt-4 text-center max-w-xl">
              <p className="font-serif text-sm sm:text-base font-light text-white/95">
                {selectedItem.headline}
              </p>
              {selectedItem.desc && (
                <p className="mt-1 text-xs text-white/60 font-light leading-relaxed hidden sm:block">
                  {selectedItem.desc}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
