"use client";

import type { DietaryTag, MenuSubgroup } from "@/lib/full-menu-data";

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
  if (activeSubgroups.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-end gap-4">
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
