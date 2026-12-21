"use client";

import { motion } from "framer-motion";
import { PinIcon, PhoneIcon, UserIcon } from "@/components/icons";
import { EASE_EDITORIAL } from "@/components/motion-primitives";
import {
  LOCATION_OPTIONS,
  TIME_SLOTS,
  GUEST_OPTIONS,
  type ReservationData,
} from "./types";

export function ReservationFormInputs({
  formData,
  setFormData,
}: {
  formData: ReservationData;
  setFormData: (data: ReservationData) => void;
}) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: EASE_EDITORIAL }}
        className="space-y-3"
      >
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4 text-[#C5A880]">
              <UserIcon className="h-4 w-4" />
            </div>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Full Name"
              className="w-full rounded-full border border-white/25 bg-black/20 py-3.5 pl-11 pr-5 text-xs font-light text-white placeholder-white/55 backdrop-blur-md transition-all focus:border-[#C5A880] focus:bg-black/35 focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
            />
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4 text-[#C5A880]">
              <PhoneIcon className="h-4 w-4" />
            </div>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Phone Number"
              className="w-full rounded-full border border-white/25 bg-black/20 py-3.5 pl-11 pr-5 text-xs font-light text-white placeholder-white/55 backdrop-blur-md transition-all focus:border-[#C5A880] focus:bg-black/35 focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: EASE_EDITORIAL }}
        className="relative"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4 text-[#C5A880]">
          <PinIcon className="h-4 w-4" />
        </div>
        <select
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          className="w-full rounded-full border border-white/25 bg-black/20 py-3.5 pl-11 pr-10 text-xs font-light text-white backdrop-blur-md transition-all focus:border-[#C5A880] focus:bg-black/35 focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
        >
          {LOCATION_OPTIONS.map((loc) => (
            <option key={loc} value={loc} className="bg-[#1C261A] text-white">
              {loc}
            </option>
          ))}
        </select>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: EASE_EDITORIAL }}
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
      >
        <div className="relative">
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full rounded-full border border-white/25 bg-black/20 py-3.5 px-5 text-xs font-light text-white placeholder-white/55 backdrop-blur-md transition-all focus:border-[#C5A880] focus:bg-black/35 focus:outline-none focus:ring-1 focus:ring-[#C5A880] [color-scheme:dark]"
          />
        </div>

        <div className="relative">
          <select
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full rounded-full border border-white/25 bg-black/20 py-3.5 pl-5 pr-10 text-xs font-light text-white backdrop-blur-md transition-all focus:border-[#C5A880] focus:bg-black/35 focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot} className="bg-[#1C261A] text-white">
                {slot}
              </option>
            ))}
          </select>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: EASE_EDITORIAL }}
        className="relative"
      >
        <select
          value={formData.guests}
          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
          className="w-full rounded-full border border-white/25 bg-black/20 py-3.5 pl-5 pr-10 text-xs font-light text-white backdrop-blur-md transition-all focus:border-[#C5A880] focus:bg-black/35 focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
        >
          {GUEST_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-[#1C261A] text-white">
              {opt}
            </option>
          ))}
        </select>
      </motion.div>
    </>
  );
}
