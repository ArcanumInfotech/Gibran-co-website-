"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, type MotionValue } from "framer-motion";
import { EASE_EDITORIAL } from "@/components/motion-primitives";

export function JourneyIndicator({
  active,
  count,
  label,
  progress,
  reduced,
}: {
  active: number;
  count: number;
  label: string;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  return (
    <div className="mt-4 flex items-center gap-8 border-t border-white/10 pt-8 text-xs text-[#9FA89D]">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-warmGold">
          {String(active + 1).padStart(2, "0")}
        </span>
        <span className="h-px w-8 bg-white/20" />
        <span className="text-white/40">{String(count).padStart(2, "0")}</span>
      </div>

      <motion.span
        key={label}
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={reduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
        className="inline-flex items-center gap-2"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-warmGold" />
        <span className="text-[11px] uppercase tracking-wider text-[#B5BFB2]">
          {label}
        </span>
      </motion.span>

      <div className="ml-auto hidden h-px w-32 bg-white/15 sm:block">
        <motion.div
          className="h-full origin-left bg-warmGold"
          style={reduced ? { scaleX: 1 } : { scaleX: progress }}
        />
      </div>
    </div>
  );
}

export function useActiveSlide(progress: MotionValue<number>, count: number) {
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, "change", (value) => {
    const next = Math.min(count - 1, Math.max(0, Math.floor(value * count)));
    setActive((current) => (current === next ? current : next));
  });

  return active;
}
