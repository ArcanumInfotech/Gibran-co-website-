"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { MenuItem } from "@/lib/full-menu-data";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";
import { DishModalDetails } from "./dish-modal-details";
import { DishPlaceholder } from "./dish-placeholder";

export function DishModal({
  dish,
  onClose,
  onAddToSelection,
}: {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToSelection: (dish: MenuItem) => void;
}) {
  const { lenis } = useSmoothScroll();
  const modalCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dish) return;

    lenis?.stop();
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      document.body.style.paddingRight = prevPadding;
      lenis?.start();
    };
  }, [dish, lenis]);

  useEffect(() => {
    if (!dish) return;
    const el = modalCardRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, [dish]);

  if (!dish) return null;

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 overscroll-contain"
      >
        {/* Backdrop */}
        <motion.div
          data-lenis-prevent="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#161D15]/75 backdrop-blur-sm overscroll-contain"
        />

        {/* Modal Card */}
        <motion.div
          ref={modalCardRef}
          data-lenis-prevent="true"
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl border border-[#ECE5D6] bg-[#FAF8F5] shadow-2xl"
          style={{ overscrollBehavior: "contain" }}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Dish Image */}
          <div className="relative h-52 sm:h-64 w-full bg-[#EFE9DC]">
            {dish.image ? (
              <Image
                src={dish.image}
                alt={dish.name}
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <DishPlaceholder />
            )}
            {dish.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold tracking-widest text-[#1C241B] uppercase shadow-md backdrop-blur-sm">
                {dish.badge}
              </span>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-transparent to-transparent h-20 bottom-0 top-auto" />
          </div>

          {/* Content */}
          <DishModalDetails
            dish={dish}
            onClose={onClose}
            onAddToSelection={onAddToSelection}
          />
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
