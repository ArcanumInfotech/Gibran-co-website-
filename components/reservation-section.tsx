"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRightIcon, ClockIcon, PhoneIcon } from "@/components/icons";
import { EASE_EDITORIAL, Magnetic, SplitText, usePrefersReducedMotion } from "@/components/motion-primitives";

const featuredDishes = [
  {
    src: "/assets/gallery/dishes/mixed-grill-platter.jpg",
    title: "Grand Mixed Grill",
    note: "Charcoal-seared skewers, warm bread & toum",
  },
  {
    src: "/assets/gallery/dishes/arayes.jpg",
    title: "Charcoal-Grilled Arayes",
    note: "Crisp spiced lamb pita from the embers",
  },
  {
    src: "/assets/gallery/dishes/lebanese-breakfast.jpg",
    title: "Lebanese Table Spread",
    note: "Labneh, halloumi, olives & warm flatbread",
  },
];

export function ReservationSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="reservations"
      className="grain relative w-full max-w-full overflow-hidden border-b border-white/10 bg-[#161D15] py-16 sm:py-20 lg:py-28 text-[#FAF8F5]"
    >
      <div className="shell relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="inline-flex items-center justify-center gap-3"
          >
            <span className="h-px w-8 bg-warmGold" />
            <span className="eyebrow !text-warmGold">Table Reservations</span>
            <span className="h-px w-8 bg-warmGold" />
          </motion.div>

          <h2 className="mt-4 font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal leading-tight tracking-tight text-white">
            <SplitText text="Reserve Your Table for" as="span" />
            <br />
            <SplitText
              text="An Evening of Distinction"
              as="span"
              delay={0.15}
              wordClassName="italic text-warmGold font-light"
            />
          </h2>

          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL, delay: 0.2 }}
            className="mx-auto mt-4 sm:mt-6 max-w-2xl text-xs sm:text-base font-light leading-relaxed text-[#BCC6B8] tracking-wide px-2 sm:px-0"
          >
            Step into an atmosphere of unhurried elegance, candlelit ambiance, and
            Levantine culinary poise. Reserve your table in advance for breakfast, lunch or dinner
            service at Lulu Island, Abu Dhabi.
          </motion.p>

          {/* 3 Featured Dish Photos */}
          <motion.div
            initial={reduced ? undefined : "hidden"}
            whileInView={reduced ? undefined : "show"}
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
            }}
            className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6"
          >
            {featuredDishes.map((dish) => (
              <motion.div
                key={dish.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: EASE_EDITORIAL },
                  },
                }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md transition-colors hover:border-warmGold/40 hover:bg-white/[0.07]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={dish.src}
                    alt={dish.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161D15]/80 via-transparent to-transparent" />
                </div>
                <div className="p-4 text-left">
                  <span className="block font-serif text-base font-semibold text-white">
                    {dish.title}
                  </span>
                  <span className="mt-1 block text-xs font-light text-[#9FA89D]">
                    {dish.note}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL, delay: 0.45 }}
            className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 max-w-xl sm:max-w-none mx-auto flex-wrap"
          >
            <Magnetic strength={0.22} className="w-full sm:w-auto">
              <Link
                href="/reservation"
                className="btn-pill group w-full sm:w-auto justify-center bg-[#6d7835] text-white shadow-xl hover:bg-[#5b642c] hover:scale-[1.02]"
              >
                <span>Book a Table Online</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-500 ease-editorial group-hover:translate-x-1.5" />
              </Link>
            </Magnetic>

            <a
              href="tel:+971568763616"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-5 sm:px-6 py-3.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#FAF8F5] backdrop-blur-md transition-all duration-300 hover:border-warmGold hover:bg-white/10 hover:text-warmGold"
            >
              <PhoneIcon className="h-4 w-4 text-warmGold transition-transform duration-300 group-hover:scale-110" />
              <span>Call Concierge</span>
            </a>
          </motion.div>

          <motion.div
            initial={reduced ? undefined : { opacity: 0 }}
            whileInView={reduced ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 sm:mt-8 flex items-center justify-center gap-2 text-[11px] sm:text-xs text-[#8A9588] px-4 text-center"
          >
            <ClockIcon className="h-3.5 w-3.5 text-warmGold shrink-0" />
            <span>Open Daily • 12:00 PM – 11:00 PM across all houses</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
