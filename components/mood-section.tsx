"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { EASE_EDITORIAL, SplitText, usePrefersReducedMotion } from "@/components/motion-primitives";

const featuredMoodDishes = [
  {
    src: "/assets/gallery/dishes/shish-taouk.jpg",
    name: "Shish Taouk",
  },
  {
    src: "/assets/gallery/dishes/hummus.jpg",
    name: "Hummus",
  },
  {
    src: "/assets/gallery/dishes/kibbeh.jpg",
    name: "Kibbeh",
  },
];

export function MoodSection() {
  const section = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.3]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["22%", "-22%"]);

  return (
    <section
      ref={section}
      className="relative w-full max-w-full overflow-hidden bg-[#131912] py-16 sm:py-24 text-white lg:py-28"
    >
      {/* Candlelit background with depth */}
      <motion.div
        className="absolute inset-0 select-none"
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
      >
        <Image
          src="/images/candlelight.jpg"
          alt="Romantic ambient candlelight dinner table setting"
          fill
          sizes="100vw"
          className="h-full w-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #131912 0%, rgba(19,25,18,0.72) 45%, rgba(19,25,18,0.9) 100%)",
          }}
        />
      </motion.div>

      <div className="relative z-10">
        <div className="shell grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="space-y-5 sm:space-y-6 lg:col-span-7">
            <motion.span
              className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#A8B7A4]"
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            >
              Fine Dining Reimagined
            </motion.span>

            <h2 className="font-serif text-3xl font-normal leading-tight sm:text-5xl lg:text-6xl">
              <SplitText text="Immerse Yourself in an" as="span" />
              <br />
              <SplitText
                text="Atmosphere"
                as="span"
                delay={0.2}
                wordClassName="italic text-[#E8ECE6]"
              />{" "}
              <SplitText text="of Elegance" as="span" delay={0.3} />
            </h2>

            <motion.p
              className="max-w-xl text-sm font-light leading-relaxed text-[#B5BFB2] sm:text-base"
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL, delay: 0.45 }}
            >
              From the first morning coffee to a conversation that stretches into the evening, Lebanese generosity sets the rhythm. We feed the appetite for good food, good company and the feeling of belonging. Welcome to{" "}
              <span className="whitespace-nowrap">Gibran &amp; Co.</span>
            </motion.p>

            <motion.div
              className="pt-2"
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL, delay: 0.6 }}
            >
              {/* <button type="button" className="btn-ghost group">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white pl-0.5 text-oliveDark transition-transform duration-500 ease-editorial group-hover:scale-110">
                  <PlayIcon className="h-3 w-3" />
                </span>
                Watch Our Story
              </button> */}
            </motion.div>

            {/* 3 Featured Dish Photos */}
            <motion.div
              className="grid max-w-xl grid-cols-3 gap-3 sm:gap-4 border-t border-white/10 pt-6 sm:pt-8"
              initial={reduced ? undefined : "hidden"}
              whileInView={reduced ? undefined : "show"}
              viewport={{ once: true, margin: "-60px" }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } },
              }}
            >
              {featuredMoodDishes.map((dish) => (
                <motion.div
                  key={dish.name}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: EASE_EDITORIAL },
                    },
                  }}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-md transition-colors hover:border-warmGold/40"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={dish.src}
                      alt={dish.name}
                      fill
                      sizes="(max-width: 640px) 33vw, 180px"
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2.5 py-2 text-center">
                    <span className="block font-serif text-xs sm:text-sm font-medium text-white truncate">
                      {dish.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Floating quote card — drifts against the scroll */}
          <motion.div
            className="flex flex-col items-center text-center lg:col-span-5 lg:items-end lg:text-right"
            style={reduced ? undefined : { y: cardY }}
          >
            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.9, y: 40 }}
              whileInView={reduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease: EASE_EDITORIAL }}
              whileHover={reduced ? undefined : { scale: 1.02 }}
              className="glass-dark w-full max-w-md rounded-2xl p-6 sm:p-8"
            >
              <p className="font-serif italic text-2xl text-warmGold sm:text-3xl leading-snug">
                “For the other half of your hunger.”
              </p>
              <p className="mt-3 text-xs sm:text-sm font-light tracking-wide text-[#FAF8F5]/90">
                Gibran is the inspiration. You are the “&amp; Co.”
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
