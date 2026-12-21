"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { EASE_EDITORIAL, SplitText, usePrefersReducedMotion } from "@/components/motion-primitives";
import { ArrowRightIcon, PlusIcon } from "@/components/icons";
import { useTasteMenuPreview } from "./taste-the-difference/use-taste-menu";
import { TasteMenuPreview } from "./taste-the-difference/taste-menu-preview";

export function TasteTheDifference() {
  const reduced = usePrefersReducedMotion();
  const { activeIndex, setActive, dynamicCategories, category } = useTasteMenuPreview();

  return (
    <section id="menu" className="grain relative w-full max-w-full overflow-hidden bg-[#F4EFE6] py-16 sm:py-20 lg:py-28">
      <div className="shell">
        {/* Split hero */}
        <div className="mb-12 sm:mb-16 grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <motion.span
              className="eyebrow !font-semibold"
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            >
              Our Menu
            </motion.span>

            <h2 className="font-serif text-3xl font-normal leading-tight text-oliveDark sm:text-5xl lg:text-6xl">
              <SplitText text="Taste" as="span" />
              <br />
              <SplitText
                text="The Difference"
                as="span"
                delay={0.15}
                wordClassName="italic"
              />
            </h2>

            <motion.p
              className="max-w-lg text-sm font-light leading-relaxed text-oliveMuted sm:text-base"
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL, delay: 0.4 }}
            >
              From freshly sourced ingredients to international gourmet flavors,
              our menu is crafted to delight every palate with precision and soul.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4 pt-2"
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL, delay: 0.55 }}
            >
              <Link
                href="/menu"
                id="view-full-menu-button"
                className="btn-ink group"
              >
                View Full Menu
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-500 ease-editorial group-hover:translate-x-1.5" />
              </Link>
            </motion.div>
          </div>

          {/* Artisanal Soup Bowl Showcase */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 30 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
              className="relative w-full max-w-lg select-none"
            >
              {/* Culinary feature image — gentle continuous float */}
              <motion.div
                animate={reduced ? undefined : { y: [0, -12, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#ECE7DC] shadow-[0_24px_48px_-12px_rgba(28,36,27,0.28)]"
              >
                <Image
                  src="/images/taste-feature.jpg"
                  alt="Gibran & Co. signature Levantine salad platter with spiced beef shawarma, crispy shoestring potatoes, pomegranate jewels, and tahini drizzle"
                  fill
                  sizes="(min-width: 1024px) 32rem, 100vw"
                  priority
                  className="relative z-10 h-full w-full object-cover pointer-events-none select-none"
                />
              </motion.div>

              {/* Fresh • Seasonal • Local Badge */}
              <motion.div
                initial={reduced ? undefined : { opacity: 0, y: 24, scale: 0.9 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5, ease: EASE_EDITORIAL }}
                className="absolute -bottom-2 left-2 z-20 flex max-w-[calc(100%-1rem)] items-center gap-2 whitespace-nowrap rounded-full border border-[#ECE7DC] bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur-md sm:bottom-4 sm:left-4 sm:px-6 sm:py-2.5"
              >
                <span className="inline-block h-2 w-2 shrink-0 animate-pulse rounded-full bg-oliveDark" />
                <span className="font-script text-base sm:text-2xl tracking-wide text-oliveDark truncate">
                  Fresh • Seasonal • Local
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Compact preview tabs */}
        <TasteMenuPreview
          dynamicCategories={dynamicCategories}
          activeIndex={activeIndex}
          category={category}
          reduced={reduced}
          onSelectCategory={setActive}
        />
      </div>
    </section>
  );
}
