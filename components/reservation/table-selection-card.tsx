"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EASE_EDITORIAL } from "@/components/motion-primitives";
import {
  updateDishQuantity,
  removeDishFromSelection,
  type SelectedDishItem,
} from "@/lib/table-selection";

export function TableSelectionCard({
  selectedDishes,
}: {
  selectedDishes: SelectedDishItem[];
}) {
  if (selectedDishes.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
      className="rounded-2xl border border-[#C5A880]/50 bg-black/60 p-4 sm:p-5 backdrop-blur-xl shadow-2xl space-y-3"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6d7835] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#6d7835]" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A880]">
            Added to Table Selection ({selectedDishes.reduce((a, b) => a + b.quantity, 0)})
          </span>
        </div>

        <Link href="/menu" className="text-[11px] font-medium text-[#C5A880] hover:underline">
          + Add More Dishes
        </Link>
      </div>

      <div className="max-h-48 overflow-y-auto space-y-2 pr-1 divide-y divide-white/5">
        {selectedDishes.map((dish) => (
          <div key={dish.id} className="flex items-center justify-between pt-2 first:pt-0">
            <div className="flex items-center gap-2.5">
              {dish.imageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={dish.imageUrl}
                  alt={dish.name}
                  className="h-10 w-10 rounded-lg object-cover border border-white/15"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-base">
                  🍽️
                </div>
              )}
              <div>
                <p className="text-xs font-medium text-white">{dish.name}</p>
                <p className="text-[11px] text-[#A6B8A2] tabular-nums">
                  AED {dish.price} each
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-full border border-white/20 bg-black/40">
                <button
                  type="button"
                  onClick={() => updateDishQuantity(dish.id, -1)}
                  className="px-2 py-0.5 text-xs text-white/70 hover:text-[#C5A880]"
                  title="Decrease quantity"
                >
                  -
                </button>
                <span className="px-1 text-xs font-bold text-white tabular-nums">
                  {dish.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateDishQuantity(dish.id, 1)}
                  className="px-2 py-0.5 text-xs text-white/70 hover:text-[#C5A880]"
                  title="Increase quantity"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeDishFromSelection(dish.id)}
                className="p-1 text-xs text-white/40 hover:text-red-400 transition-colors"
                title="Remove dish"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2 text-xs">
        <span className="text-white/60">Table Dishes Total:</span>
        <span className="font-bold text-[#C5A880] text-sm tabular-nums">
          AED {selectedDishes.reduce((sum, d) => sum + d.price * d.quantity, 0)}
        </span>
      </div>
    </motion.div>
  );
}
