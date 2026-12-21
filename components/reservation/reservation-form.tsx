"use client";

import { motion } from "framer-motion";
import {
  PinIcon,
  PhoneIcon,
  WhatsAppIcon,
  ArrowRightIcon,
  PlayIcon,
  PauseIcon,
  UserIcon,
} from "@/components/icons";
import { EASE_EDITORIAL, SplitText, Magnetic } from "@/components/motion-primitives";
import { createWhatsAppUrl } from "@/lib/reservation-utils";
import type { SelectedDishItem } from "@/lib/table-selection";
import {
  LOCATION_OPTIONS,
  TIME_SLOTS,
  GUEST_OPTIONS,
  type ReservationData,
} from "./types";
import { TableSelectionCard } from "./table-selection-card";

export function ReservationForm({
  formData,
  setFormData,
  selectedDishes,
  isSubmitting,
  isPlayingBgVideo,
  onToggleVideo,
  onSubmit,
}: {
  formData: ReservationData;
  setFormData: (data: ReservationData) => void;
  selectedDishes: SelectedDishItem[];
  isSubmitting: boolean;
  isPlayingBgVideo: boolean;
  onToggleVideo: () => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <motion.div
      key="reservation-form"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.35, ease: EASE_EDITORIAL } }}
      transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
      className="space-y-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
        className="flex items-center justify-between"
      >
        <span className="block text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A880]">
          RESERVATION
        </span>

        <button
          type="button"
          onClick={onToggleVideo}
          className="inline-flex lg:hidden items-center gap-2 rounded-full border border-[#6d7835] bg-[#6d7835] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white shadow-md active:scale-95 transition-all hover:bg-[#5b642c]"
        >
          {isPlayingBgVideo ? (
            <>
              <PauseIcon className="h-3 w-3 fill-white" />
              <span>Playing</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            </>
          ) : (
            <>
              <PlayIcon className="h-3 w-3 fill-white translate-x-0.5" />
              <span>Play Atmosphere</span>
            </>
          )}
        </button>
      </motion.div>

      <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] xl:text-6xl font-normal leading-[1.12] text-[#FAF7F0]">
        <SplitText text="Reserve Your" as="span" delay={0.18} immediate />
        <br />
        <SplitText text="Table" as="span" delay={0.32} immediate />
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.42, ease: EASE_EDITORIAL }}
        className="max-w-md text-xs font-light leading-relaxed text-[#D2DCD0] sm:text-sm"
      >
        Indulge in an unforgettable dining experience. Book your table
        in advance and let us take care of the rest.
      </motion.p>

      <TableSelectionCard selectedDishes={selectedDishes} />

      <form onSubmit={onSubmit} className="space-y-4 pt-2">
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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: EASE_EDITORIAL }}
          className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <Magnetic strength={0.22} className="flex-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-xl transition-all duration-300 hover:bg-[#20ba59] hover:shadow-2xl active:scale-95 disabled:opacity-60"
            >
              <WhatsAppIcon className="h-4 w-4 fill-white" />
              <span>{isSubmitting ? "Opening WhatsApp..." : "Reserve on WhatsApp"}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </Magnetic>

          <a
            href={createWhatsAppUrl({
              name: formData.name,
              phone: formData.phone,
              location: formData.location,
              time: formData.time,
              date: formData.date,
              guests: formData.guests,
              seating: formData.seating,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-xs font-medium text-white backdrop-blur-md transition-all hover:bg-white/20 hover:border-[#25D366]"
          >
            <WhatsAppIcon className="h-4 w-4 fill-[#25D366]" />
            <span>Direct Chat</span>
          </a>
        </motion.div>
      </form>
    </motion.div>
  );
}
