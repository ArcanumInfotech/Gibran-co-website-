"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { pillars, restaurantLocations } from "@/lib/data";
import {
  iconMap,
  PinIcon,
  ClockIcon,
  PhoneIcon,
  ArrowRightIcon,
  NavigationIcon,
} from "@/components/icons";
import { EASE_EDITORIAL, usePrefersReducedMotion } from "@/components/motion-primitives";
import { OliveBranchBotanical } from "@/components/olive-branch-botanical";

export function Pillars() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="about"
      className="grain relative w-full max-w-full border-b border-[#ECE7DC] bg-[#FAF7F0] py-16 lg:py-24 scroll-mt-20 overflow-hidden"
    >
      <span id="pillars" aria-hidden="true" className="absolute -top-24 pointer-events-none" />

      {/* CASCADING BOTANICAL OLIVE BRANCH DRAPE (Matching natural ceiling garland) */}
      <motion.div
        aria-hidden="true"
        animate={reduced ? undefined : { y: [0, -6, 0], rotate: [8, 9.5, 8] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="pointer-events-none absolute -top-1 -right-3 xs:-right-2 sm:-top-3 sm:right-[4%] md:-top-5 md:right-[10%] lg:-top-6 lg:right-[12%] xl:right-[14%] z-0 select-none opacity-60 sm:opacity-75 md:opacity-90"
      >
        <OliveBranchBotanical
          variant="drape"
          className="h-28 w-24 xs:h-32 xs:w-28 sm:h-52 sm:w-44 md:h-[380px] md:w-[300px] lg:h-[480px] lg:w-[380px] xl:h-[540px] xl:w-[420px]"
        />
      </motion.div>

      {/* Subtle bottom-left branch accent */}
      <motion.div
        aria-hidden="true"
        animate={reduced ? undefined : { y: [0, 8, 0], rotate: [-24, -22, -24] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -left-6 bottom-8 sm:-left-4 lg:left-6 sm:bottom-16 z-0 select-none opacity-30 sm:opacity-45 md:opacity-50"
      >
        <OliveBranchBotanical
          variant={2}
          flip
          className="h-28 w-28 sm:h-44 sm:w-44 lg:h-64 lg:w-64"
        />
      </motion.div>

      <div className="shell space-y-16 lg:space-y-20 relative z-10">
        {/* About Section Header */}
        <motion.div
          className="mx-auto max-w-3xl text-center space-y-4"
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
        >
          {/* Olive Branch Botanical Emblem */}
          <motion.div
            className="mx-auto flex justify-center mb-2"
            initial={reduced ? undefined : { opacity: 0, scale: 0.88, y: 10 }}
            whileInView={reduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
          >
            <Image
              src="/images/olive-branch-botanical-lively.png"
              alt="Olive Branch Botanical Illustration"
              width={90}
              height={90}
              className="h-16 sm:h-20 w-auto drop-shadow-md transition-transform duration-700 ease-editorial hover:scale-105"
            />
          </motion.div>

          <div className="inline-flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-warmGold" />
            <span className="eyebrow !text-warmGold">GIBRAN &amp; CO.</span>
            <span className="h-px w-8 bg-warmGold" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-oliveDark">
            For the other half of your hunger.
          </h2>

          {/* Kahlil Gibran Literary Quote Card */}
          <div className="relative mx-auto my-6 max-w-2xl rounded-2xl sm:rounded-3xl border border-[#E3DAC9] bg-[#FAF5EC] p-6 sm:p-8 shadow-xs">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FAF7F0] px-4 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-warmGold">
              The Philosophy
            </span>
            <p
              dir="rtl"
              className="font-arabic text-xl sm:text-2xl lg:text-[26px] font-normal leading-relaxed text-oliveDark tracking-wide"
            >
              «فإن خبزتم بغير مبالاة، خبزتم خبزًا مرًّا لا يُشبع إلا نصف جوع الإنسان.»
            </p>
            <p className="mt-3 font-serif italic text-base sm:text-lg lg:text-xl text-oliveDark/90 leading-relaxed">
              “For if you bake bread with indifference, you bake a bitter bread that feeds but half man’s hunger.”
            </p>
            <p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.22em] text-warmGold font-medium">
              — جبران خليل جبران | Kahlil Gibran
            </p>
          </div>

          {/* Brand Story Prose */}
          <div className="mx-auto max-w-2xl space-y-3.5 text-center text-xs sm:text-base font-light leading-relaxed text-oliveMuted/90 tracking-wide px-2 sm:px-0">
            <p className="font-serif text-base sm:text-xl font-normal text-oliveDark">
              Warm bread. Strong coffee. Something in the middle for everyone.
            </p>
            <p>
              Gibran &amp; Co. is a modern Lebanese deli built around the pleasure of feeding people well. An open kitchen, a generous table, and the instinct to pull up another chair.
            </p>
            <p>
              From the first morning coffee to a conversation that stretches into the evening, Lebanese generosity sets the rhythm. Plates are passed. Stories unfold. One more bite becomes one more hour.
            </p>
            <p>
              We feed the appetite for good food, good company and the feeling of belonging.
            </p>
            <div className="pt-2">
              <span className="inline-block rounded-full border border-warmGold/40 bg-warmGold/10 px-5 py-2 text-xs sm:text-sm font-serif italic text-oliveDark font-medium tracking-wide">
                Gibran is the inspiration. You are the “&amp; Co.”
              </span>
            </div>
          </div>
        </motion.div>

        {/* 4 Brand Pillars Grid */}
        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-4 lg:gap-8"
          initial={reduced ? undefined : "hidden"}
          whileInView={reduced ? undefined : "show"}
          viewport={{ once: true, margin: "-70px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {pillars.map((pillar) => {
            const Icon = iconMap[pillar.icon];
            return (
              <motion.article
                key={pillar.title}
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.85, ease: EASE_EDITORIAL },
                  },
                }}
                whileHover={reduced ? undefined : { y: -6 }}
                className="group flex flex-col items-center rounded-2xl border border-[#ECE7DC]/60 bg-[#F6F2E8]/70 p-3.5 sm:p-5 text-center transition-all duration-500 hover:border-warmGold/40 hover:bg-[#F2ECE0] hover:shadow-sm"
              >
                <div className="relative mb-2.5 sm:mb-3 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center overflow-hidden rounded-full bg-[#EAE4D5] text-oliveDark">
                  {/* Ring that draws itself in on hover */}
                  <span className="absolute inset-0 rounded-full border border-warmGold/0 transition-colors duration-500 group-hover:border-warmGold/60" />
                  <Icon className="relative h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-700 ease-editorial group-hover:rotate-[18deg] group-hover:scale-110" />
                </div>

                <h4 className="font-serif text-base sm:text-lg font-semibold text-oliveDark">
                  {pillar.title}
                </h4>
                <p className="mt-0.5 text-[10px] sm:text-[11px] uppercase tracking-wider text-oliveMuted">
                  {pillar.caption}
                </p>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Locations Section Showcase */}
        <div className="pt-6 border-t border-[#ECE7DC]/70">
          <motion.div
            className="mx-auto mb-10 max-w-2xl text-center space-y-3"
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
          >
            <div className="inline-flex items-center justify-center gap-2 text-oliveDark">
              <PinIcon className="h-4 w-4 text-warmGold" />
              <span className="eyebrow !text-oliveDark">Our Location</span>
            </div>

            <h3 className="font-serif text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-normal text-oliveDark">
              Visit Us at Lulu Island, Abu Dhabi
            </h3>

            <p className="text-xs sm:text-sm font-light text-oliveMuted leading-relaxed px-2 sm:px-0">
              The island location is an important part of the restaurant&apos;s character,
              offering guests a different setting in which to enjoy Lebanese food and hospitality.
            </p>
          </motion.div>

          {/* Location Card */}
          <motion.div
            className="mx-auto max-w-lg"
            initial={reduced ? undefined : "hidden"}
            whileInView={reduced ? undefined : "show"}
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12 } },
            }}
          >
            {restaurantLocations.map((loc) => (
              <motion.article
                key={loc.id}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: EASE_EDITORIAL },
                  },
                }}
                whileHover={reduced ? undefined : { y: -5 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ECE7DC] bg-white/80 p-5 sm:p-7 shadow-[0_4px_20px_-4px_rgba(28,36,27,0.05)] backdrop-blur-sm transition-all duration-500 hover:border-warmGold/60 hover:bg-white hover:shadow-[0_12px_32px_-8px_rgba(43,51,41,0.12)]"
              >
                {/* Top decorative accent */}
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-warmGold/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div>
                  {/* Card Header & Badge */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#8A9A86] block">
                        {loc.country}
                      </span>
                      <h4 className="font-serif text-2xl lg:text-3xl font-semibold text-oliveDark mt-0.5">
                        {loc.city}
                      </h4>
                      <p className="text-xs font-medium text-warmGold tracking-wide mt-0.5">
                        {loc.district}
                      </p>
                    </div>

                    {loc.badge && (
                      <span className="rounded-full border border-warmGold/30 bg-[#FAF7F0] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-oliveDark shrink-0">
                        {loc.badge}
                      </span>
                    )}
                  </div>

                  {/* Location Meta Details */}
                  <div className="space-y-3.5 border-t border-[#ECE7DC]/60 pt-4 text-xs text-oliveMuted">
                    <div className="flex items-start gap-2.5">
                      <PinIcon className="h-4 w-4 shrink-0 text-warmGold mt-0.5" />
                      <span className="leading-snug text-oliveDark/90">
                        {loc.address}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <ClockIcon className="h-4 w-4 shrink-0 text-warmGold" />
                      <span className="text-oliveDark/80">{loc.hours}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <a
                        href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                        aria-label="Call Concierge"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-warmGold/40 bg-[#FAF7F0] text-warmGold transition-colors hover:bg-warmGold hover:text-white"
                      >
                        <PhoneIcon className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href="https://wa.me/971568763616"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp Concierge"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#25D366]/35 bg-[#25D366]/10 text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white"
                      >
                        <span className="sr-only">WhatsApp</span>
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.094.188-.219.797-.922 1.016-1.234.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.328.156.547.234.625.359.078.125.078.734-.172 1.438z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-5 border-t border-[#ECE7DC]/60 flex items-center justify-between gap-3">
                  <Link
                    href={`/reservation?location=${encodeURIComponent(loc.city)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-oliveDark px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#6d7835] hover:shadow-sm"
                  >
                    <span>Reserve</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </Link>

                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-oliveMuted hover:text-oliveDark transition-colors group/link"
                  >
                    <span>Directions</span>
                    <NavigationIcon className="h-3 w-3 text-warmGold transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
