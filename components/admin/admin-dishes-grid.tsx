"use client";

import Image from "next/image";
import type { MenuItem } from "@/lib/full-menu-data";

export function AdminDishesGrid({
  dishes,
  onEdit,
  onDelete,
}: {
  dishes: MenuItem[];
  onEdit: (dish: MenuItem) => void;
  onDelete: (dish: MenuItem) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {dishes.map((dish) => (
        <div
          key={dish.id}
          className="group flex flex-col justify-between rounded-2xl border border-[#ECE5D6] bg-white p-4 shadow-xs transition-shadow hover:shadow-lg"
        >
          <div>
            <div className="relative mb-3 h-44 w-full overflow-hidden rounded-xl bg-[#F2EDE2]">
              {dish.image ? (
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  unoptimized
                  sizes="300px"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-xs text-[#8A9A86]">
                  No photo
                </div>
              )}

              {dish.badge && (
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold tracking-wider text-[#1C241B] uppercase shadow-xs">
                  {dish.badge}
                </span>
              )}

              <span className="absolute right-3 bottom-3 rounded-full bg-[#162115]/80 px-2 py-0.5 text-[9px] font-mono text-white backdrop-blur-xs">
                {dish.subgroupName || "Subgroup"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#9A7B4F]">
                {dish.groupName || "Food Menu"}
              </span>
              <span className="font-sans text-base font-bold tabular-nums text-[#1C241B]">
                AED {dish.price}
              </span>
            </div>

            <h3 className="font-serif text-lg font-semibold text-[#1C241B] leading-snug">
              {dish.name}
            </h3>

            <p className="mt-1 line-clamp-2 text-xs text-[#6E7569] leading-relaxed">
              {dish.description}
            </p>

            {dish.dietary && dish.dietary.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1">
                {dish.dietary
                  .filter((d) => d !== "All")
                  .map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#FAF7F0] border border-[#ECE5D6] px-2 py-0.5 text-[9px] font-medium text-[#586255]"
                    >
                      {tag}
                    </span>
                  ))}
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#F2ECE0] pt-3">
            <button
              type="button"
              onClick={() => onEdit(dish)}
              className="rounded-lg border border-[#D5C9B3] px-3 py-1.5 text-xs font-semibold text-[#1C241B] hover:bg-[#FAF7F0] transition-colors"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(dish)}
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
