"use client";

import { useScroll } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";

import { journeySlides } from "@/lib/data";
import { JourneyPlate } from "@/components/journey-plate";
import { StoryModal } from "@/components/story-modal";
import { usePrefersReducedMotion } from "@/components/smooth-scroll-provider";
import { Magnetic } from "@/components/motion-primitives";
import { ArrowRightIcon } from "@/components/icons";
import { Slide } from "./journey/journey-slide";
import { JourneyIndicator, useActiveSlide } from "./journey/journey-indicator";

/** Scroll length allotted to each slide, on top of the pinned viewport. */
const SCROLL_PER_SLIDE_VH = 62;

export function Journey() {
  const section = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  const count = journeySlides.length;

  // Pinned range: progress 0 when the section top meets the viewport top,
  // 1 when the section bottom meets the viewport bottom.
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  const active = useActiveSlide(scrollYProgress, count);

  return (
    <section
      ref={section}
      id="culinary-journey"
      className="relative border-b border-white/10 bg-[#181D17] text-white"
      style={{ height: `${count * SCROLL_PER_SLIDE_VH + 100}vh` }}
    >
      {/* Pinned viewport. `overflow-hidden` lives here, never on an ancestor
          of a sticky element, or the pin silently fails. */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Plate + its scrims. The scrims MUST stay nested inside the plate:
            `lg:w-1/2` then means half the plate (half of 3/5), so the footage
            dissolves into the ground exactly at the plate's left edge. As a
            sibling of the plate it would measure against the viewport instead,
            leaving an unscrimmed band where the plate still shows. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full origin-right lg:w-3/5"
        >
          <JourneyPlate className="z-0" />

          {/* Desktop scrim: smoothly melts the video's left edge into the text column */}
          <div className="absolute inset-0 z-10 hidden w-full bg-gradient-to-r from-[#181D17] via-[#181D17]/85 to-transparent lg:block lg:w-1/2" />
          {/* Mobile scrim: dark top gradient so top-aligned copy & controls are crisp and legible */}
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#181D17]/90 via-[#181D17]/45 to-[#181D17]/75 lg:hidden" />
          {/* `inset-x-0 bottom-0`, not `inset-0 … bottom-0`: with top, height
              and bottom all set, `bottom` is ignored and the fade would sit at
              the top of the plate. */}
          <div
            className="absolute inset-x-0 bottom-0 z-10 h-28"
            style={{
              background:
                "linear-gradient(to top, #181D17 0%, rgba(24,29,23,0.4) 45%, transparent 100%)",
            }}
          />
        </div>

        {/* Header clearance: top-aligned on mobile (over dark scrim), centered on desktop */}
        <div className="relative z-10 flex h-full items-start pt-[calc(var(--header-h)+1.25rem)] pb-10 lg:items-center lg:pt-[var(--header-h)]">
          <div className="shell w-full">
            <div className="max-w-xl space-y-6 lg:space-y-7">
              {/* Copy block — all slides share one grid cell so swapping
                  never shifts the layout. */}
              <div className="grid">
                {journeySlides.map((slide, i) => (
                  <Slide
                    key={slide.line1 + slide.line2}
                    slide={slide}
                    active={i === active}
                    reduced={reduced}
                  />
                ))}
              </div>

              {/* Actions stay put across slides, as in the original design. */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 sm:pt-3">
                <Magnetic strength={0.2}>
                  <Link
                    href="/gallery"
                    className="btn-paper group"
                  >
                    Explore Gallery
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-500 ease-editorial group-hover:translate-x-1.5" />
                  </Link>
                </Magnetic>

                {/* <button
                  type="button"
                  onClick={() => setIsStoryOpen(true)}
                  aria-haspopup="dialog"
                  aria-expanded={isStoryOpen}
                  className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF8F5]/80 transition-colors hover:text-warmGold"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 pl-0.5 backdrop-blur-md transition-all duration-500 ease-editorial group-hover:scale-110 group-hover:border-warmGold/60">
                    <PlayIcon className="h-3 w-3" />
                  </span>
                  Watch Story
                </button> */}
              </div>

              <JourneyIndicator
                active={active}
                count={count}
                label={journeySlides[active].label}
                progress={scrollYProgress}
                reduced={reduced}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Cinematic Story Modal */}
      <StoryModal
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
      />
    </section>
  );
}
