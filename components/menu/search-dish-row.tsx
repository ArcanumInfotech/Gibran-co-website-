"use client";

import Image from "next/image";
import type { MenuItem } from "@/lib/full-menu-data";
import { DishPlaceholder } from "./dish-placeholder";

export function SearchDishRow({
  item,
  onSelect,
}: {
  item: MenuItem;
  onSelect: (dish: MenuItem) => void;
}) {
  return (
    <div
      onClick={() => onSelect(item)}
      className="group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-[#EDE7D9] bg-white p-3 shadow-xs hover:border-[#1C241B]/30 hover:bg-[#F6F2E8] transition-all"
    >
      <div className="flex items-center gap-3">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#EFE9DD]">
          {item.image ? (
            <Image src={item.image} alt={item.name} fill className="object-cover" />
          ) : (
            <DishPlaceholder compact />
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-serif text-sm font-semibold text-[#1C241B] group-hover:text-[#C5A880] transition-colors">
              {item.name}
            </h4>
            {item.nameLocal && (
              <span className="text-xs text-[#7A8374] font-medium" dir="rtl">
                {item.nameLocal}
              </span>
            )}
          </div>
          <p className="line-clamp-1 text-[11px] text-[#767E71]">{item.description}</p>
        </div>
      </div>
      <div className="text-right">
        <span className="font-sans text-xs sm:text-sm font-bold tabular-nums tracking-normal text-[#1C241B]">
          {item.currency || "AED"} {Number(item.price).toFixed(2)}
        </span>
        {item.badge && (
          <span className="block text-[8.5px] font-bold uppercase tracking-wider text-[#C5A880]">
            {item.badge}
          </span>
        )}
      </div>
    </div>
  );
}
