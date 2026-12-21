"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { OliveBranchBotanical } from "@/components/olive-branch-botanical";
import { EASE_EDITORIAL, usePrefersReducedMotion } from "@/components/motion-primitives";
import { corporateProfile } from "@/lib/data";
import { ArrowRightIcon } from "@/components/icons";
import { AboutValuesSection } from "./about-values-section";
import { AboutDestinationSection } from "./about-destination-section";

export function AboutView() {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="relative w-full max-w-full overflow-hidden bg-[#FAF7F0] text-oliveDark">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO BANNER WITH CASCADING BOTANICAL OLIVE BRANCH DRAPE
      ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[58vh] sm:min-h-[64vh] lg:min-h-[72vh] w-full overflow-hidden bg-[#182317] text-[#FAF7F0] flex flex-col justify-center">
        {/* Ambient atmospheric backdrop */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/reservation-dining.jpg"
            alt="Gibran & Co. architectural dining hall"
            fill
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-center opacity-45 brightness-75 transition-transform duration-1000 scale-105"
          />
          {/* Moody olive gradient veil */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#172316] via-[#172316]/85 to-[#172316]/50" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#182317] via-transparent to-[#182317]/60" />
        </div>

        {/* LARGE CASCADING BOTANICAL OLIVE BRANCH ACCENT */}
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0], rotate: [2, 3.5, 2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          className="pointer-events-none absolute top-[34%] -left-10 sm:-left-16 md:-left-20 lg:-left-24 z-0 select-none opacity-20 sm:opacity-30 md:opacity-40 transition-opacity duration-700"
        >
          <OliveBranchBotanical
            variant="cascade-left"
            className="w-32 h-[180px] sm:w-64 sm:h-[360px] md:w-[380px] md:h-[530px] lg:w-[460px] lg:h-[640px] xl:w-[500px] xl:h-[700px]"
          />
        </motion.div>

        {/* CASCADING BOTANICAL OLIVE BRANCH DRAPE (Matching natural ceiling garland) */}
        <motion.div
          animate={reduced ? undefined : { y: [0, -6, 0], rotate: [8, 9.5, 8] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="pointer-events-none absolute -top-1 -right-3 xs:-right-2 sm:-top-3 sm:right-[6%] md:-top-4 md:right-[10%] lg:-top-5 lg:right-[13%] xl:-top-6 xl:right-[15%] z-0 select-none opacity-30 sm:opacity-35 md:opacity-40 transition-opacity duration-700"
        >
          <OliveBranchBotanical
            variant="drape"
            className="h-28 w-24 xs:h-32 xs:w-28 sm:h-64 sm:w-52 md:h-[400px] md:w-[320px] lg:h-[480px] lg:w-[380px] xl:h-[540px] xl:w-[420px]"
          />
        </motion.div>

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            className="max-w-2xl space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-10 bg-warmGold" />
              <span className="text-xs uppercase tracking-[0.25em] text-warmGold font-medium">
                GIBRAN &amp; CO.
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight text-[#FAF7F0]">
              For the other half of <br />
              <span className="italic font-light text-warmGold">your hunger.</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg font-light leading-relaxed text-[#FAF7F0]/85 tracking-wide max-w-xl">
              Gibran &amp; Co. is a contemporary Lebanese restaurant opening on Lulu Island, Abu Dhabi,
              under {corporateProfile.management} and the management of {corporateProfile.managingDirector}.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/reservation"
                className="inline-flex items-center gap-2 rounded-full bg-warmGold px-6 py-3 text-xs uppercase tracking-wider text-forestDark font-medium transition-all duration-300 hover:bg-[#E5C178] hover:shadow-lg hover:shadow-warmGold/20"
              >
                Book a Table
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs uppercase tracking-wider text-[#FAF7F0] transition-colors duration-300 hover:border-warmGold hover:text-warmGold"
              >
                Explore Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. PHILOSOPHY & BOTANICAL INSPIRATION
      ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 lg:py-28 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-warmGold" />
              <span className="eyebrow !text-warmGold">The Inspiration</span>
            </div>

            {/* Kahlil Gibran Literary Quote Card */}
            <div className="rounded-2xl sm:rounded-3xl border border-[#E3DAC9] bg-[#FAF5EC] p-6 sm:p-7 shadow-xs space-y-3">
              <p
                dir="rtl"
                className="font-arabic text-xl sm:text-2xl font-normal leading-relaxed text-oliveDark tracking-wide"
              >
                «فإن خبزتم بغير مبالاة، خبزتم خبزًا مرًّا لا يُشبع إلا نصف جوع الإنسان.»
              </p>
              <p className="font-serif italic text-base sm:text-lg text-oliveDark/90 leading-relaxed">
                “For if you bake bread with indifference, you bake a bitter bread that feeds but half man’s hunger.”
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-warmGold font-medium">
                — جبران خليل جبران | Kahlil Gibran
              </p>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-oliveDark">
              Warm bread. Strong coffee. <br className="hidden sm:inline" />
              <span className="italic text-oliveDark/80">Something in the middle for everyone.</span>
            </h2>

            <div className="space-y-3 text-sm sm:text-base font-light leading-relaxed text-oliveMuted/95 tracking-wide">
              <p>
                Gibran &amp; Co. is a modern Lebanese deli built around the pleasure of feeding people well. An open kitchen, a generous table, and the instinct to pull up another chair.
              </p>
              <p>
                From the first morning coffee to a conversation that stretches into the evening, Lebanese generosity sets the rhythm. Plates are passed. Stories unfold. One more bite becomes one more hour.
              </p>
              <p>
                We feed the appetite for good food, good company and the feeling of belonging.
              </p>
            </div>

            <div className="pt-2">
              <span className="inline-block rounded-full border border-warmGold/40 bg-warmGold/10 px-6 py-2.5 text-xs sm:text-sm font-serif italic text-oliveDark font-medium tracking-wide">
                Gibran is the inspiration. You are the “&amp; Co.”
              </span>
            </div>
          </motion.div>

          {/* Visual Showcase Card */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#ECE7DC] shadow-xl bg-[#182317]">
              <video
                src="/video/about-inspiration.mp4?v=2"
                poster="/images/about-inspiration-poster.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="Gibran & Co. modern Lebanese deli culinary showcase"
                className="h-full w-full object-cover transform-gpu [backface-visibility:hidden]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="pointer-events-none absolute bottom-6 left-6 right-6 text-white">
                <span className="eyebrow !text-warmGold mb-1 block">Modern Lebanese Deli</span>
                <p className="font-serif text-xl sm:text-2xl font-normal">
                  Warm Bread &amp; Strong Coffee
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. VISION, MISSION & CORE VALUES (CORPORATE PROFILE) */}
      <AboutValuesSection />

      {/* 4. OUR HOUSE & LOCATION */}
      <AboutDestinationSection />
    </div>
  );
}
