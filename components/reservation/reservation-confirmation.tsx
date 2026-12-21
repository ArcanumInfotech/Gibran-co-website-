"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { WhatsAppIcon, CopyIcon, CheckIcon } from "@/components/icons";
import { formatReservationMessage, createWhatsAppUrl } from "@/lib/reservation-utils";
import type { SelectedDishItem } from "@/lib/table-selection";
import type { ReservationData } from "./types";

export function ReservationConfirmation({
  bookingRef,
  formData,
  selectedDishes,
  copied,
  setCopied,
  onReset,
}: {
  bookingRef: string;
  formData: ReservationData;
  selectedDishes: SelectedDishItem[];
  copied: boolean;
  setCopied: (v: boolean) => void;
  onReset: () => void;
}) {
  return (
    <motion.div
      key="confirmation-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="rounded-3xl border border-white/25 bg-black/40 p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6d7835] text-white text-lg font-bold">
          ✓
        </span>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A880]">
            Confirmed Reservation
          </span>
          <h2 className="font-serif text-2xl font-semibold text-white">
            Table Reserved
          </h2>
        </div>
      </div>

      <p className="text-xs font-light leading-relaxed text-white/80">
        Thank you, <strong className="font-semibold text-white">{formData.name}</strong>.
        Your table has been reserved with Haute Cuisine concierge.
      </p>

      <div className="rounded-2xl border border-white/15 bg-white/5 p-4 space-y-2.5 text-xs">
        <div className="flex justify-between">
          <span className="text-white/60">Booking Code:</span>
          <span className="font-mono font-bold text-[#C5A880]">{bookingRef}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Guests:</span>
          <span className="font-medium text-white">{formData.guests}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Time &amp; Date:</span>
          <span className="font-medium text-white">
            {formData.time} • {formData.date || "Tonight"}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Location:</span>
          <span className="font-medium text-white">{formData.location}</span>
        </div>
        {formData.phone && (
          <div className="flex justify-between">
            <span className="text-white/60">Phone:</span>
            <span className="font-medium text-white">{formData.phone}</span>
          </div>
        )}
        {selectedDishes.length > 0 && (
          <div className="border-t border-white/10 pt-2 space-y-1.5">
            <div className="flex justify-between font-semibold text-[#C5A880]">
              <span>Table Selection ({selectedDishes.reduce((a, b) => a + b.quantity, 0)} items):</span>
              <span>AED {selectedDishes.reduce((sum, d) => sum + d.price * d.quantity, 0)}</span>
            </div>
            <div className="space-y-1">
              {selectedDishes.map((d) => (
                <div key={d.id} className="flex justify-between text-white/80 text-[11px]">
                  <span>{d.quantity}x {d.name}</span>
                  <span className="tabular-nums text-white/90">AED {d.price * d.quantity}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-white/20 bg-black/40 p-4 space-y-3 backdrop-blur-xl">
        <p className="text-xs text-white/75 leading-relaxed">
          Your table reservation has been recorded. Please save or copy your booking reference for check-in:
        </p>

        <button
          type="button"
          onClick={() => {
            const msg = formatReservationMessage({
              bookingCode: bookingRef,
              name: formData.name,
              phone: formData.phone,
              guests: formData.guests,
              time: formData.time,
              date: formData.date,
              location: formData.location,
              seating: formData.seating,
              notes: formData.notes,
              selectedDishes: selectedDishes.map((d) => ({
                name: d.name,
                quantity: d.quantity,
                price: d.price,
              })),
            });
            navigator.clipboard.writeText(msg).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2500);
            });
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#C5A880]/50 bg-[#C5A880]/15 py-3 text-xs font-semibold text-white transition-all hover:bg-[#C5A880]/25 hover:border-[#C5A880] active:scale-[0.99]"
        >
          {copied ? (
            <>
              <CheckIcon className="h-4 w-4 text-[#25D366]" />
              <span className="text-[#25D366] font-semibold">Booking Details Copied!</span>
            </>
          ) : (
            <>
              <CopyIcon className="h-4 w-4 text-[#C5A880]" />
              <span>Copy Reservation Details</span>
            </>
          )}
        </button>

        <a
          href={createWhatsAppUrl({
            bookingCode: bookingRef,
            name: formData.name,
            phone: formData.phone,
            guests: formData.guests,
            time: formData.time,
            date: formData.date || "Tonight",
            location: formData.location,
            seating: formData.seating,
            notes: formData.notes,
            selectedDishes: selectedDishes.map((d) => ({
              name: d.name,
              quantity: d.quantity,
              price: d.price,
            })),
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-xs font-semibold text-white shadow-md hover:bg-[#20ba59] transition-all active:scale-[0.99]"
        >
          <WhatsAppIcon className="h-4 w-4 fill-white" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onReset}
          className="rounded-full bg-[#6d7835] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#5b642c] transition-all shadow-md"
        >
          Book Another Table
        </button>
        <Link
          href="/"
          className="rounded-full bg-[#6d7835] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#5b642c] transition-all shadow-md"
        >
          Return to Home
        </Link>
      </div>
    </motion.div>
  );
}
