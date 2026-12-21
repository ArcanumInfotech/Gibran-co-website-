"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { journeySlides } from "@/lib/data";
import { EASE_EDITORIAL } from "@/components/motion-primitives";

export function Slide({
  slide,
  active,
  reduced,
}: {
  slide: (typeof journeySlides)[number];
  active: boolean;
  reduced: boolean;
}) {
  if (reduced) {
    return active ? (
      <div className="[grid-area:1/1]">
        <SlideCopy slide={slide} />
      </div>
    ) : null;
  }

  return (
    <motion.div
      className="[grid-area:1/1]"
      initial="hidden"
      animate={active ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.07 } },
      }}
      aria-hidden={!active}
      {...(!active ? { inert: true as const } : {})}
    >
      <SlideCopy slide={slide} />
    </motion.div>
  );
}

function SlideCopy({ slide }: { slide: (typeof journeySlides)[number] }) {
  return (
    <>
      <MaskLine>
        <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-warmGold drop-shadow-sm">
          <span className="inline-block h-px w-8 bg-warmGold" />
          {slide.eyebrow}
        </span>
      </MaskLine>

      <h2 className="font-serif text-3xl sm:text-5xl lg:text-[62px] font-normal leading-[1.18] sm:leading-[1.14] tracking-tight text-[#FAF8F5] drop-shadow-sm">
        <MaskLine>
          <span className="block pr-4 sm:pr-8">{slide.line1}</span>
        </MaskLine>
        <MaskLine>
          <span className="block italic font-light text-warmGold pr-4 sm:pr-8">
            {slide.line2}
          </span>
        </MaskLine>
      </h2>

      <motion.p
        className="max-w-lg text-sm font-light leading-relaxed tracking-wide text-[#BCC6B8] sm:text-base drop-shadow-sm"
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: EASE_EDITORIAL },
          },
        }}
      >
        {slide.body}
      </motion.p>
    </>
  );
}

function MaskLine({ children }: { children: ReactNode }) {
  return (
    <motion.span
      className="block overflow-hidden px-[0.6em] -mx-[0.6em] pt-[0.15em] -mt-[0.15em] pb-[0.45em] -mb-[0.45em]"
      variants={{
        hidden: { y: "130%", opacity: 0 },
        show: {
          y: "0%",
          opacity: 1,
          transition: { duration: 0.85, ease: EASE_EDITORIAL },
        },
      }}
    >
      {children}
    </motion.span>
  );
}
