"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { MenuItem } from "@/lib/full-menu-data";
import type { SelectedDishItem } from "@/lib/table-selection";
import { EASE_EDITORIAL } from "@/components/motion-primitives";
import { DishPlaceholder } from "./dish-placeholder";

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: EASE_EDITORIAL },
  },
};

export function MenuContentDishCard({
  dish,
  defaultCurrency,
  selectedDishes,
  onSelectDish,
  onAddToSelection,
  onUpdateQuantity,
}: {
  dish: MenuItem;
  defaultCurrency?: string;
  selectedDishes: SelectedDishItem[];
  onSelectDish: (dish: MenuItem) => void;
  onAddToSelection: (dish: MenuItem) => void;
  onUpdateQuantity: (dishId: string, delta: number) => void;
}) {
  const selectedItem = selectedDishes.find(
    (item) => (dish.id && item.id === dish.id) || item.name.toLowerCase() === dish.name.toLowerCase()
  );
  const currentQty = selectedItem?.quantity || 0;

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.45, ease: EASE_EDITORIAL } }}
      onClick={() => onSelectDish(dish)}
      className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#ECE5D6] bg-white p-3.5 shadow-xs transition-shadow duration-300 hover:shadow-xl hover:border-[#D5CDBC]"
    >
      <div className="relative mb-3 h-44 w-full overflow-hidden rounded-xl bg-[#F2EDE2] sm:h-48">
        {dish.image ? (
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            unoptimized
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
            className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-108"
          />
        ) : (
          <DishPlaceholder />
        )}

        {dish.badge && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold tracking-wider text-[#1C241B] uppercase shadow-xs backdrop-blur-sm"
          >
            {dish.badge}
          </motion.span>
        )}

        {dish.subgroupName && (
          <span className="absolute bottom-3 right-3 rounded-full bg-[#162115]/80 px-2.5 py-0.5 text-[9px] font-mono tracking-wider text-white backdrop-blur-xs">
            {dish.subgroupName}
          </span>
        )}
      </div>

      <div className="flex-1 min-h-[72px]">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg font-normal leading-snug text-[#1C241B] transition-colors group-hover:text-[#6d7835]">
            {dish.name}
          </h3>
          {dish.nameLocal && (
            <span className="font-serif text-sm text-[#7A8374] shrink-0 font-medium" dir="rtl">
              {dish.nameLocal}
            </span>
          )}
        </div>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6E7569]">{dish.description}</p>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1">
        {dish.rawDietary?.isSpicy && (
          <span className="rounded-full bg-red-50 border border-red-200 px-2 py-0.5 text-[9px] font-semibold text-red-700 flex items-center gap-0.5">
            <span>🌶️</span> Spicy
          </span>
        )}
        {dish.rawDietary?.isVeg && (
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[9px] font-semibold text-emerald-700 flex items-center gap-0.5">
            <span>🌱</span> Veg
          </span>
        )}
        {dish.rawDietary?.isHalal && (
          <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[9px] font-semibold text-amber-800">
            Halal
          </span>
        )}
        {dish.dietary &&
          dish.dietary
            .filter((tag) => tag !== "All" && tag !== "Spicy" && tag !== "Vegetarian" && tag !== "Halal")
            .map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#FAF7F0] border border-[#ECE5D6] px-2 py-0.5 text-[9px] font-medium text-[#586255]"
              >
                {tag}
              </span>
            ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#F2ECE0] pt-3">
        <span className="font-sans text-base font-bold tabular-nums text-[#1C241B]">
          {dish.currency || defaultCurrency || "AED"} {Number(dish.price).toFixed(2)}
        </span>

        {currentQty > 0 ? (
          <div
            className="flex items-center rounded-full border border-[#6d7835] bg-[#6d7835]/10 p-0.5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onUpdateQuantity(selectedItem!.id, -1)}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#6d7835] text-xs font-bold shadow-xs hover:bg-[#6d7835] hover:text-white transition-colors"
              title="Decrease quantity"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="px-2 text-xs font-bold text-[#1C241B] tabular-nums">{currentQty}</span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(selectedItem!.id, 1)}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#6d7835] text-white text-xs font-bold shadow-xs hover:bg-[#5a642a] transition-colors"
              title="Increase quantity"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        ) : (
          <motion.button
            type="button"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onAddToSelection(dish);
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6d7835] text-white text-xs font-bold shadow-xs hover:bg-[#5a642a] transition-colors"
            title="Add to table selection"
            aria-label={`Add ${dish.name} to table selection`}
          >
            +
          </motion.button>
        )}
      </div>
    </motion.article>
  );
}
