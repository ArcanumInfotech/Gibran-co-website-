"use client";

import type { DietaryTag, MenuSubgroup } from "@/lib/full-menu-data";

const DIETARY_FILTERS: DietaryTag[] = [
  "All",
  "Vegetarian",
  "Non-Vegetarian",
  "Halal",
  "Spicy",
  "Chef's Selection",
];

export function FullMenuDietaryBar({
  activeDietary,
  activeSubgroupId,
  activeSubgroups,
  onChangeDietary,
  onChangeSubgroup,
}: {
  activeDietary: DietaryTag;
  activeSubgroupId: string;
  activeSubgroups: MenuSubgroup[];
  onChangeDietary: (tag: DietaryTag) => void;
  onChangeSubgroup: (subgroupId: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {DIETARY_FILTERS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => onChangeDietary(tag)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              activeDietary === tag
                ? "bg-[#6d7835] text-white"
                : "bg-[#EBE5D8] text-[#3A4337] hover:bg-[#E2DBCC]"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {activeSubgroups.map((sub) => (
          <button
            key={sub.id}
            type="button"
            onClick={() => onChangeSubgroup(sub.id)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
              activeSubgroupId === sub.id
                ? "bg-[#1C241B] text-white"
                : "bg-white border border-[#D5C9B3] text-[#5A6355] hover:border-[#1C241B]"
            }`}
          >
            {sub.name}
          </button>
        ))}
      </div>
    </div>
  );
}
