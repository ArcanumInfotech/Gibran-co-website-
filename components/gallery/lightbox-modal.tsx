"use client";

import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GalleryItem } from "@/lib/gallery-data";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { EASE_EDITORIAL } from "@/components/motion-primitives";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";
import { LightboxSidebar } from "./lightbox-sidebar";

interface LightboxModalProps {
  isOpen: boolean;
  currentIndex: number;
  items: GalleryItem[];
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  isOpen,
  currentIndex,
  items,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const { lenis } = useSmoothScroll();
  const modalBoxRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const currentItem = items[currentIndex] || items[0];

  const handlePrev = () => {
    onSelectIndex((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onSelectIndex((currentIndex + 1) % items.length);
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    lenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalPadding = document.body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.paddingRight = originalPadding;
      lenis?.start();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentIndex, items.length, lenis]);

  useEffect(() => {
    if (!isOpen) return;
    const el = modalBoxRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          data-lenis-prevent="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-primary/80 backdrop-blur-xl overscroll-contain"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop zoom out closer */}
          <div
            className="absolute inset-0 cursor-zoom-out"
            onClick={onClose}
            aria-label="Close modal backdrop"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalBoxRef}
            data-lenis-prevent="true"
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden overscroll-contain rounded-2xl border border-white/20 bg-surface-container-lowest shadow-2xl md:flex-row max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Image/Video View */}
            <div className="relative flex min-h-[300px] sm:min-h-[360px] md:min-h-[500px] md:w-7/12 items-center justify-center overflow-hidden bg-black">
              {currentItem.isVideo && currentItem.videoSrc ? (
                <video
                  key={currentItem.videoSrc}
                  src={currentItem.videoSrc}
                  poster={currentItem.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="h-full w-full max-h-[85vh] object-contain"
                />
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={currentItem.src}
                  alt={currentItem.headline}
                  key={currentItem.src}
                  className="h-full w-full max-h-[85vh] object-contain transition-all duration-500"
                />
              )}

              {/* Prev Button */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous artwork"
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/80 text-primary shadow backdrop-blur-md transition-all hover:scale-105 hover:bg-surface"
              >
                <ArrowLeftIcon className="h-5 w-5" />
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next artwork"
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/80 text-primary shadow backdrop-blur-md transition-all hover:scale-105 hover:bg-surface"
              >
                <ArrowRightIcon className="h-5 w-5" />
              </button>

              {/* Bottom Frame Counter */}
              <div className="absolute bottom-4 left-4 rounded-full bg-primary/75 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-surface backdrop-blur-md">
                {String(currentIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </div>
            </div>

            {/* Right Curatorial Details */}
            <LightboxSidebar
              currentItem={currentItem}
              copied={copied}
              onClose={onClose}
              onCopyLink={handleCopyLink}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
