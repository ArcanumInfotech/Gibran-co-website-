"use client";

import Image from "next/image";
import type { MenuItem } from "@/lib/full-menu-data";

export function AdminDishesTable({
  dishes,
  onEdit,
  onDelete,
}: {
  dishes: MenuItem[];
  onEdit: (dish: MenuItem) => void;
  onDelete: (dish: MenuItem) => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#ECE5D6] bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF7F0] border-b border-[#ECE5D6] text-[10px] font-mono uppercase tracking-wider text-[#6E7569]">
            <tr>
              <th className="py-3 px-4">Dish</th>
              <th className="py-3 px-4">Group / Subgroup</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Dietary Tags</th>
              <th className="py-3 px-4">Badge</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2ECE0]">
            {dishes.map((dish) => (
              <tr key={dish.id} className="hover:bg-[#FAF7F0]/40 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#F2EDE2]">
                      {dish.image && (
                        <Image src={dish.image} alt={dish.name} fill unoptimized className="object-cover" />
                      )}
                    </div>
                    <div>
                      <span className="font-semibold text-[#1C241B] block">{dish.name}</span>
                      <span className="line-clamp-1 text-[11px] text-[#7A8374]">{dish.description}</span>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="font-medium text-[#1C241B] block">{dish.groupName}</span>
                  <span className="text-[10px] text-[#868E81]">{dish.subgroupName}</span>
                </td>
                <td className="py-3 px-4 font-bold tabular-nums text-[#1C241B]">AED {dish.price}</td>
                <td className="py-3 px-4">
                  <div className="flex flex-wrap gap-1">
                    {dish.dietary
                      ?.filter((d) => d !== "All")
                      .map((t) => (
                        <span key={t} className="rounded bg-[#FAF7F0] px-1.5 py-0.5 text-[9px] text-[#586255]">
                          {t}
                        </span>
                      ))}
                  </div>
                </td>
                <td className="py-3 px-4">
                  {dish.badge ? (
                    <span className="rounded-full bg-[#FAF7F0] border border-[#ECE5D6] px-2 py-0.5 text-[9px] font-bold text-[#1C241B]">
                      {dish.badge}
                    </span>
                  ) : (
                    <span className="text-[#A2AAA0]">—</span>
                  )}
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit(dish)}
                      className="rounded px-2.5 py-1 font-semibold text-[#1C241B] hover:bg-[#FAF7F0]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(dish)}
                      className="rounded px-2.5 py-1 font-semibold text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
