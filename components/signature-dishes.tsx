"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type React from "react";
import { EASE_EDITORIAL, SplitText } from "@/components/motion-primitives";
import { ArrowLeftIcon, ArrowRightIcon, PauseIcon, PlayIcon } from "@/components/icons";
import { useSignatureDishesCarousel } from "./signature-dishes/use-signature-dishes";
import { SignatureDishCard, CarouselButton } from "./signature-dishes/dish-card";

export function SignatureDishes() {
  const {
    trackRef,
    index,
    maxIndex,
    displayDishes,
    isAutoPlay,
    setIsAutoPlay,
    setIsHovered,
    scrollToCard,
  } = useSignatureDishesCarousel();

  /* Arrow-key support while the carousel has focus. */
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToCard(index >= maxIndex ? 0 : index + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToCard(index <= 0 ? maxIndex : index - 1);
    }
  };

  return (
    <section
      id="signature"
      className="grain relative w-full max-w-full overflow-hidden scroll-mt-20 lg:scroll-mt-24 border-b border-[#ECE7DC] bg-[#FAF7F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        {/* Header */}
        <div className="mb-8 sm:mb-12 flex flex-wrap items-end justify-between gap-4 sm:gap-6">
          <div>
            <motion.span
              className="eyebrow mb-2"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            >
              Artisanal Flavors
            </motion.span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal leading-tight text-oliveDark">
              <SplitText text="Our Signature Dishes" as="span" />
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label={isAutoPlay ? "Pause auto-scroll" : "Start auto-scroll"}
              title={isAutoPlay ? "Pause auto-scroll" : "Start auto-scroll"}
              onClick={() => setIsAutoPlay((prev) => !prev)}
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-oliveDark/20 text-oliveDark transition-all duration-300 ease-editorial hover:border-[#6d7835] hover:bg-[#6d7835] hover:text-white"
            >
              {isAutoPlay ? (
                <PauseIcon className="h-3.5 w-3.5 fill-current" />
              ) : (
                <PlayIcon className="h-3.5 w-3.5 fill-current ml-0.5" />
              )}
            </button>
            <CarouselButton
              label="Previous dishes"
              onClick={() => scrollToCard(index <= 0 ? maxIndex : index - 1)}
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </CarouselButton>
            <CarouselButton
              label="Next dishes"
              onClick={() => scrollToCard(index >= maxIndex ? 0 : index + 1)}
            >
              <ArrowRightIcon className="h-4 w-4" />
            </CarouselButton>
          </div>
        </div>

        {/* Track with hover & touch pauses */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => {
            setTimeout(() => setIsHovered(false), 2000);
          }}
          className="relative"
        >

          {/* Track */}
          {displayDishes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D5C9B3] bg-white/70 p-10 text-center">
              <p className="font-serif text-xl sm:text-2xl text-oliveDark">
                Seasonal Signature Creations Coming Soon
              </p>
              <p className="mt-2 mx-auto max-w-md text-xs sm:text-sm text-oliveMuted leading-relaxed">
                Our chefs are curating our next signature selections. Explore our full Levantine menu in the meantime.
              </p>
              <Link
                href="/menu"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#6d7835] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#5b642c]"
              >
                <span>Explore Full Menu</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div
              ref={trackRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Signature dishes"
              tabIndex={0}
              onKeyDown={onKeyDown}
              className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-hidden px-6 pb-4 outline-none scroll-smooth lg:-mx-12 lg:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden overscroll-x-contain overscroll-y-none"
              style={{ touchAction: "pan-x pan-y" }}
            >
              {displayDishes.map((dish, i) => (
                <SignatureDishCard
                  key={dish.id + i}
                  dish={dish}
                  index={i}
                  total={displayDishes.length}
                />
              ))}
            </div>
          )}
        </div>

        {/* Progress rail */}
        {maxIndex > 0 && (
          <div className="mt-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#ECE7DC]">
              <motion.div
                className="h-full origin-left bg-warmGold"
                animate={{ scaleX: maxIndex === 0 ? 1 : (index + 1) / (maxIndex + 1) }}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              />
            </div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-oliveMuted">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(maxIndex + 1).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
