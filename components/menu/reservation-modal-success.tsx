"use client";

import { CopyIcon, CheckIcon, WhatsAppIcon } from "@/components/icons";
import { formatReservationMessage, createWhatsAppUrl } from "@/lib/reservation-utils";
import type { SelectedDishItem } from "@/lib/table-selection";

export function ReservationModalSuccess({
  confirmationCode,
  name,
  phone,
  guests,
  time,
  date,
  location,
  seating,
  selectedDishes,
  copied,
  setCopied,
  onReset,
}: {
  confirmationCode: string;
  name: string;
  phone: string;
  guests: string;
  time: string;
  date: string;
  location: string;
  seating: string;
  selectedDishes: SelectedDishItem[];
  copied: boolean;
  setCopied: (v: boolean) => void;
  onReset: () => void;
}) {
  return (
    <div className="py-6 text-center space-y-4">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#6d7835] text-white">
        <svg className="h-6 w-6 stroke-current" fill="none" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      </div>

      <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#C5A880]">
        Reservation Confirmed
      </span>
      <h3 className="font-serif text-3xl font-normal text-[#1C241B]">
        We Look Forward to Welcoming You
      </h3>
      <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#6E7569]">
        Your table for <strong>{guests}</strong> at <strong>{location}</strong> has been secured for <strong>{time}</strong> ({seating}).
      </p>

      <div className="mx-auto inline-block rounded-2xl border border-dashed border-[#C5A880] bg-[#F7F2E7] px-6 py-3">
        <span className="block text-[9px] font-semibold uppercase tracking-widest text-[#7B8475]">
          Reservation Code
        </span>
        <span className="font-mono text-base font-bold tracking-widest text-[#1C241B]">
          {confirmationCode}
        </span>
      </div>

      {selectedDishes.length > 0 && (
        <div className="mx-auto max-w-sm rounded-xl border border-[#DCD5C6] bg-white p-3 text-left space-y-1.5 shadow-xs">
          <div className="flex justify-between text-xs font-bold text-[#1C241B] border-b border-[#F0ECE1] pb-1.5">
            <span>Table Selection ({selectedDishes.reduce((a, b) => a + b.quantity, 0)} items)</span>
            <span className="text-[#6d7835]">
              AED {selectedDishes.reduce((sum, d) => sum + d.price * d.quantity, 0)}
            </span>
          </div>
          <div className="max-h-28 overflow-y-auto space-y-1 text-[11px] text-[#4A5346] pr-1">
            {selectedDishes.map((dish) => (
              <div key={dish.id} className="flex justify-between">
                <span>
                  {dish.quantity}x {dish.name}
                </span>
                <span className="tabular-nums">AED {dish.price * dish.quantity}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-sm rounded-2xl border border-[#DCD5C6] bg-white p-3.5 space-y-2.5 shadow-xs text-left">
        <p className="text-[11px] text-[#4A5346] leading-relaxed">
          Your table reservation has been recorded. Please save or copy your booking reference for check-in:
        </p>

        <button
          type="button"
          onClick={() => {
            const msg = formatReservationMessage({
              bookingCode: confirmationCode,
              name,
              phone,
              guests,
              time,
              date,
              location,
              seating,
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
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#6d7835]/40 bg-[#6d7835]/10 py-2.5 text-xs font-semibold text-[#1C241B] hover:bg-[#6d7835]/20 transition-colors"
        >
          {copied ? (
            <>
              <CheckIcon className="h-3.5 w-3.5 text-[#25D366]" />
              <span className="text-[#25D366] font-semibold">Booking Details Copied!</span>
            </>
          ) : (
            <>
              <CopyIcon className="h-3.5 w-3.5 text-[#6d7835]" />
              <span>Copy Reservation Details</span>
            </>
          )}
        </button>

        <a
          href={createWhatsAppUrl({
            bookingCode: confirmationCode,
            name,
            phone,
            location,
            time,
            date,
            guests,
            seating,
            selectedDishes: selectedDishes.map((d) => ({
              name: d.name,
              quantity: d.quantity,
              price: d.price,
            })),
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#20ba59] transition-all"
        >
          <WhatsAppIcon className="h-4 w-4 fill-white" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onReset}
          className="rounded-full bg-[#6d7835] px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-md hover:bg-[#5b642c] transition-all"
        >
          Done
        </button>
      </div>
    </div>
  );
}
