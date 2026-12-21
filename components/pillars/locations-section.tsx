"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { restaurantLocations } from "@/lib/data";
import {
  PinIcon,
  ClockIcon,
  PhoneIcon,
  ArrowRightIcon,
  NavigationIcon,
} from "@/components/icons";
import { EASE_EDITORIAL } from "@/components/motion-primitives";

export function PillarsLocationsSection({ reduced }: { reduced: boolean }) {
  return (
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
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-warmGold/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div>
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

              <div className="space-y-3.5 border-t border-[#ECE7DC]/60 pt-4 text-xs text-oliveMuted">
                <div className="flex items-start gap-2.5">
                  <PinIcon className="h-4 w-4 shrink-0 text-warmGold mt-0.5" />
                  <span className="leading-snug text-oliveDark/90">{loc.address}</span>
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
  );
}
