"use client";

import { WhatsAppIcon } from "@/components/icons";
import { removeDishFromSelection, type SelectedDishItem } from "@/lib/table-selection";

export function ReservationModalForm({
  selectedDishes,
  location,
  setLocation,
  guests,
  setGuests,
  time,
  setTime,
  seating,
  setSeating,
  name,
  setName,
  phone,
  setPhone,
  onSubmit,
}: {
  selectedDishes: SelectedDishItem[];
  location: string;
  setLocation: (v: string) => void;
  guests: string;
  setGuests: (v: string) => void;
  time: string;
  setTime: (v: string) => void;
  seating: string;
  setSeating: (v: string) => void;
  name: string;
  setName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-3.5 sm:space-y-4">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C5A880]">
          Gibran &amp; Co. Reservations
        </span>
        <h3 className="font-serif text-2xl font-normal text-[#1C241B] sm:text-3xl">
          Reserve Your Table
        </h3>
        <p className="mt-1 text-xs text-[#6E7569]">
          Experience Levantine fine dining with unhurried hospitality.
        </p>
      </div>

      {selectedDishes.length > 0 && (
        <div className="rounded-2xl border border-[#DCD5C6] bg-white p-3.5 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#F0ECE1] pb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6d7835]">
              🍽️ Added to Table Selection ({selectedDishes.reduce((a, b) => a + b.quantity, 0)})
            </span>
            <span className="text-xs font-bold text-[#1C241B] tabular-nums">
              AED {selectedDishes.reduce((sum, d) => sum + d.price * d.quantity, 0)}
            </span>
          </div>
          <div className="max-h-32 overflow-y-auto space-y-1.5 divide-y divide-[#F0ECE1] pr-1">
            {selectedDishes.map((dish) => (
              <div key={dish.id} className="flex items-center justify-between pt-1.5 first:pt-0 text-xs">
                <span className="text-[#1C241B] font-medium">
                  {dish.quantity}x {dish.name}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#7B8475] tabular-nums">
                    AED {dish.price * dish.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeDishFromSelection(dish.id)}
                    className="text-[#99A293] hover:text-red-500 text-[10px] px-1"
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#1C241B]">
          Location
        </label>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="mt-1 w-full rounded-xl border border-[#DCD5C6] bg-white px-3.5 py-2.5 text-xs text-[#1C241B] focus:border-[#1C241B] focus:ring-0"
        >
          <option>Abu Dhabi — Lulu Island</option>
        </select>
      </div>

      <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#1C241B]">
            Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#DCD5C6] bg-white px-3.5 py-2.5 text-xs text-[#1C241B] focus:border-[#1C241B] focus:ring-0"
          >
            <option>1 Guest</option>
            <option>2 Guests</option>
            <option>3 Guests</option>
            <option>4 Guests</option>
            <option>6 Guests</option>
            <option>8+ Private Dining</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#1C241B]">
            Time Slot
          </label>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#DCD5C6] bg-white px-3.5 py-2.5 text-xs text-[#1C241B] focus:border-[#1C241B] focus:ring-0"
          >
            <option>12:30 PM (Lunch)</option>
            <option>2:00 PM (Lunch)</option>
            <option>7:00 PM (Dinner)</option>
            <option>8:00 PM (Dinner)</option>
            <option>9:30 PM (Late Dinner)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#1C241B]">
          Seating Experience
        </label>
        <div className="mt-1.5 grid grid-cols-1 xs:grid-cols-3 gap-1.5 sm:gap-2">
          {["Main Dining Salon", "Olive Terrace", "Chef's Table"].map((seat) => (
            <button
              key={seat}
              type="button"
              onClick={() => setSeating(seat)}
              className={`rounded-xl px-2 py-2 text-center text-[10px] sm:text-[11px] font-medium transition-all ${
                seating === seat
                  ? "bg-[#1C241B] text-white shadow-sm"
                  : "border border-[#DCD5C6] bg-white text-[#4A5346] hover:bg-[#F2ECE0]"
              }`}
            >
              {seat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 pt-1">
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#1C241B]">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="E.g. Alexander Vance"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DCD5C6] bg-white px-3.5 py-2.5 text-xs text-[#1C241B] focus:border-[#1C241B] focus:ring-0"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#1C241B]">
              Phone Number
            </label>
            <input
              type="tel"
              required
              placeholder="+971 56 876 3616"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DCD5C6] bg-white px-3.5 py-2.5 text-xs text-[#1C241B] focus:border-[#1C241B] focus:ring-0"
            />
          </div>
        </div>
      </div>

      <div className="pt-3 space-y-2">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-md hover:bg-[#20ba59] transition-all"
        >
          <WhatsAppIcon className="h-4 w-4 fill-white" />
          <span>Reserve Table on WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
