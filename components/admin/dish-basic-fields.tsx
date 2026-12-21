"use client";

import type { DietaryTag } from "@/lib/full-menu-data";
import { AVAILABLE_BADGES, AVAILABLE_DIETARY } from "./dish-form-constants";

export function DishBasicFields({
  name,
  setName,
  price,
  setPrice,
  description,
  setDescription,
  badge,
  setBadge,
  selectedDietary,
  onToggleDietary,
}: {
  name: string;
  setName: (v: string) => void;
  price: number | "";
  setPrice: (v: number | "") => void;
  description: string;
  setDescription: (v: string) => void;
  badge: string;
  setBadge: (v: string) => void;
  selectedDietary: DietaryTag[];
  onToggleDietary: (tag: DietaryTag) => void;
}) {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1.5">
            Dish Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Slow-Braised Lamb Shank"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[#D5C9B3] bg-white px-4 py-2.5 text-sm text-[#1C241B] placeholder-[#9E9B93] focus:border-[#6d7835] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1.5">
            Price (AED) *
          </label>
          <input
            type="number"
            required
            min="0.5"
            step="0.5"
            placeholder="28"
            value={price}
            onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
            className="w-full rounded-xl border border-[#D5C9B3] bg-white px-4 py-2.5 text-sm text-[#1C241B] font-semibold tabular-nums placeholder-[#9E9B93] focus:border-[#6d7835] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1.5">
          Culinary Description *
        </label>
        <textarea
          required
          rows={3}
          placeholder="Describe textures, spices, preparation method, and presentation..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl border border-[#D5C9B3] bg-white px-4 py-2.5 text-sm leading-relaxed text-[#1C241B] placeholder-[#9E9B93] focus:border-[#6d7835] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1.5">
            Distinction Badge
          </label>
          <select
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            className="w-full rounded-xl border border-[#D5C9B3] bg-white px-3.5 py-2 text-xs text-[#1C241B] focus:border-[#6d7835] focus:outline-none"
          >
            <option value="">No Special Badge</option>
            {AVAILABLE_BADGES.filter(Boolean).map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1.5">
            Dietary Tags
          </label>
          <div className="flex flex-wrap gap-1.5">
            {AVAILABLE_DIETARY.map((tag) => {
              const active = selectedDietary.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onToggleDietary(tag)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? "bg-[#1C241B] text-white"
                      : "bg-white border border-[#D5C9B3] text-[#5A6355] hover:border-[#1C241B]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
