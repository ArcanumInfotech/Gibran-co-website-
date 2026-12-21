"use client";

import { motion } from "framer-motion";
import {
  WhatsAppIcon,
  ArrowRightIcon,
  PlayIcon,
  PauseIcon,
} from "@/components/icons";
import { EASE_EDITORIAL, SplitText, Magnetic } from "@/components/motion-primitives";
import type { SelectedDishItem } from "@/lib/table-selection";
import { type ReservationData } from "./types";
import { TableSelectionCard } from "./table-selection-card";
import { ReservationFormInputs } from "./reservation-form-inputs";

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
        <ReservationFormInputs formData={formData} setFormData={setFormData} />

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
            href="https://wa.me/971568763616?text=Hello%20Gibran%20%26%20Co.%20Concierge%2C%20I%20would%20like%20to%20reserve%20a%20table."
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-black/25 px-5 py-3.5 text-xs font-semibold text-[#A6B8A2] hover:text-white hover:border-[#C5A880] transition-colors"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 fill-[#25D366]" />
            <span>Direct Chat</span>
          </a>
        </motion.div>
      </form>
    </motion.div>
  );
}
