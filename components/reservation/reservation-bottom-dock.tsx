"use client";

import { motion } from "framer-motion";
import { PinIcon, ClockIcon, PhoneIcon } from "@/components/icons";
import { EASE_EDITORIAL } from "@/components/motion-primitives";

export function ReservationBottomDock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, delay: 0.65, ease: EASE_EDITORIAL }}
      className="relative z-10 w-full px-4 pb-6 pt-2 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl rounded-2xl sm:rounded-full border border-white/15 bg-[#141C13]/85 px-6 py-4 backdrop-blur-xl shadow-2xl">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <div className="flex items-center gap-3.5 pt-2 sm:pt-0 sm:px-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A880]/30 bg-[#C5A880]/15 text-[#C5A880]">
              <PinIcon className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A6B8A2]">
                Location
              </span>
              <span className="font-serif text-sm font-medium text-white sm:text-base">
                Lulu Island, Abu Dhabi
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3.5 pt-3 sm:pt-0 sm:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A880]/30 bg-[#C5A880]/15 text-[#C5A880]">
              <ClockIcon className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A6B8A2]">
                Open Hours
              </span>
              <span className="font-sans text-sm font-medium text-white sm:text-base tracking-normal">
                12:00 PM – 11:00 PM
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3.5 pt-3 sm:pt-0 sm:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A880]/30 bg-[#C5A880]/15 text-[#C5A880]">
              <PhoneIcon className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A6B8A2]">
                Call Us
              </span>
              <a
                href="tel:+971568763616"
                className="font-sans text-sm font-medium text-white hover:text-[#C5A880] transition-colors sm:text-base tracking-normal"
              >
                +971 56 876 3616
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
