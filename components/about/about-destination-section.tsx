"use client";

import Link from "next/link";
import { restaurantLocations } from "@/lib/data";
import { PinIcon, ClockIcon, PhoneIcon, ArrowRightIcon } from "@/components/icons";

export function AboutDestinationSection() {
  return (
    <section className="relative py-20 lg:py-28 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto space-y-12">
      <div className="mx-auto max-w-2xl text-center space-y-3">
        <div className="inline-flex items-center justify-center gap-2 text-oliveDark">
          <PinIcon className="h-4 w-4 text-warmGold" />
          <span className="eyebrow !text-oliveDark">Our Destination</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-4xl font-normal text-oliveDark">
          Visit Us at Lulu Island, Abu Dhabi
        </h3>
        <p className="text-xs sm:text-sm font-light text-oliveMuted leading-relaxed">
          The island location is an important part of the restaurant&apos;s character,
          offering guests a different setting in which to enjoy Lebanese food and hospitality.
        </p>
      </div>

      <div className="mx-auto max-w-lg">
        {restaurantLocations.map((loc) => (
          <div
            key={loc.id}
            className="flex flex-col justify-between rounded-3xl border border-[#ECE7DC] bg-[#FAF7F0] p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-md hover:border-warmGold/40"
          >
            <div className="space-y-4">
              <span className="eyebrow !text-warmGold block">{loc.city}</span>
              <h4 className="font-serif text-xl sm:text-2xl font-normal text-oliveDark">
                {loc.district}
              </h4>
              <p className="text-xs sm:text-sm text-oliveMuted leading-relaxed">
                {loc.address}
              </p>

              <div className="space-y-2 pt-4 border-t border-[#ECE7DC]/80 text-xs text-oliveMuted">
                <div className="flex items-center gap-2">
                  <ClockIcon className="h-3.5 w-3.5 text-warmGold" />
                  <span>{loc.hours}</span>
                </div>
                <div className="flex items-center gap-2.5 pt-1">
                  <a
                    href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                    aria-label="Call Concierge"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-warmGold/40 bg-white text-warmGold transition-colors hover:bg-warmGold hover:text-white"
                  >
                    <PhoneIcon className="h-3.5 w-3.5" />
                  </a>
                  <span className="text-xs text-oliveMuted">Call Concierge</span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/reservation"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forestDark py-3 text-xs uppercase tracking-wider text-[#FAF7F0] transition-colors duration-300 hover:bg-forestDark/80"
              >
                Reserve a Table
                <ArrowRightIcon className="h-3.5 w-3.5 text-warmGold" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
