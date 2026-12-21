"use client";

import type { MenuItem } from "@/lib/full-menu-data";

export function DishModalDetails({
  dish,
  onClose,
  onAddToSelection,
}: {
  dish: MenuItem;
  onClose: () => void;
  onAddToSelection: (dish: MenuItem) => void;
}) {
  return (
    <div className="p-5 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
            {dish.subgroupName || dish.categoryName || "Digital Menu"}
          </span>
          <h3 className="font-serif text-2xl font-normal text-[#1C241B] sm:text-3xl">
            {dish.name}
          </h3>
          {dish.nameLocal && (
            <span className="font-serif text-base text-[#7A8374] block mt-0.5" dir="rtl">
              {dish.nameLocal}
            </span>
          )}
        </div>
        <span className="font-sans text-xl sm:text-2xl font-bold tabular-nums tracking-normal text-[#1C241B]">
          {dish.currency || "AED"} {Number(dish.price).toFixed(2)}
        </span>
      </div>

      {/* Dietary Badges */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {dish.rawDietary?.isSpicy && (
          <span className="rounded-full bg-red-50 border border-red-200 px-2.5 py-1 text-[10px] font-semibold text-red-700 flex items-center gap-1">
            <span>🌶️</span> Spicy
          </span>
        )}
        {dish.rawDietary?.isVeg && (
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
            <span>🌱</span> Vegetarian
          </span>
        )}
        {dish.rawDietary?.isHalal && (
          <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-[10px] font-semibold text-amber-800">
            Halal
          </span>
        )}
        {dish.dietary
          ?.filter((tag) => tag !== "All" && tag !== "Spicy" && tag !== "Vegetarian" && tag !== "Halal")
          .map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#FAF7F0] border border-[#ECE5D6] px-2.5 py-1 text-[10px] font-medium text-[#586255]"
            >
              {tag}
            </span>
          ))}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#6E7569]">{dish.description}</p>

      {/* Ingredients */}
      {dish.ingredients && dish.ingredients.length > 0 && (
        <div className="mt-5 border-t border-[#ECE5D6] pt-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1C241B]">
            Key Ingredients &amp; Provenance
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {dish.ingredients.map((ing) => (
              <span
                key={ing}
                className="rounded-full bg-[#EDE7DA] px-2.5 py-1 text-[11px] font-medium text-[#3A4337]"
              >
                {ing}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Wine Pairing */}
      {dish.winePairing && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#E7DFCD] bg-[#F4EFE5] p-3 text-xs text-[#2E372B]">
          <span className="text-base">🍷</span>
          <div>
            <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#C5A880]">
              Sommelier Pairing
            </span>
            <p className="font-medium">{dish.winePairing}</p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-2">
        <span className="text-xs text-[#8A9283]">
          {dish.calories ? `${dish.calories} • ` : ""}Fresh to Order
        </span>
        <button
          type="button"
          onClick={() => {
            onAddToSelection(dish);
            onClose();
          }}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6d7835] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-md hover:bg-[#5b642c] hover:scale-[1.02] transition-all"
        >
          Add to Table Selection
          <span>+</span>
        </button>
      </div>
    </div>
  );
}
