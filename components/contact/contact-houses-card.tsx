"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { restaurantLocations } from "@/lib/data";
import { EASE_EDITORIAL } from "@/components/motion-primitives";
import { PinIcon, PhoneIcon, NavigationIcon, ArrowRightIcon } from "@/components/icons";

export function ContactHousesCard({ reduced }: { reduced: boolean }) {
  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, x: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay: 0.15, ease: EASE_EDITORIAL }}
      className="lg:col-span-5 space-y-6"
    >
      <div className="rounded-3xl border border-[#ECE7DC] bg-[#FAF7F0] p-6 sm:p-8 space-y-6">
        <div>
          <span className="eyebrow !text-warmGold">Our House</span>
          <h3 className="mt-1 font-serif text-2xl font-normal text-oliveDark">
            Lulu Island, Abu Dhabi
          </h3>
        </div>

        <div className="divide-y divide-[#ECE7DC] space-y-5">
          {restaurantLocations.map((loc, i) => (
            <div key={loc.id} className={i > 0 ? "pt-5" : ""}>
              <div className="flex items-center justify-between">
                <h4 className="font-serif text-lg font-semibold text-oliveDark">
                  {loc.city}
                </h4>
                {loc.badge && (
                  <span className="rounded-full bg-warmGold/15 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-warmGold">
                    {loc.badge}
                  </span>
                )}
              </div>

              <p className="mt-1 flex items-start gap-2 text-xs font-light text-oliveMuted leading-relaxed">
                <PinIcon className="h-3.5 w-3.5 text-warmGold shrink-0 mt-0.5" />
                <span>{loc.address}</span>
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-medium">
                <a
                  href={`tel:${loc.phone.replace(/[^0-9+]/g, "")}`}
                  aria-label="Call Concierge"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#6d7835]/30 bg-white text-[#6d7835] transition-colors hover:bg-[#6d7835] hover:text-white"
                >
                  <PhoneIcon className="h-3.5 w-3.5" />
                </a>
                <span className="text-[#C5BCAD]">•</span>
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-warmGold hover:underline"
                >
                  <NavigationIcon className="h-3 w-3" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#ECE7DC] pt-5">
          <Link
            href="/reservation"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1C241B] py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:bg-[#6d7835]"
          >
            <span>Reserve a Table Online</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
