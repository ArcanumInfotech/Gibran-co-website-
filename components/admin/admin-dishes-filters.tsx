"use client";

import type { MenuSubgroup } from "@/lib/full-menu-data";
import type { MenuDataState } from "@/lib/firebase-menu";

export function AdminDishesFilters({
  menuState,
  subgroupsForActiveGroup,
  totalDishes,
  searchQuery,
  setSearchQuery,
  viewMode,
  setViewMode,
  activeGroupFilter,
  setActiveGroupFilter,
  activeSubgroupFilter,
  setActiveSubgroupFilter,
  onAddDish,
}: {
  menuState: MenuDataState;
  subgroupsForActiveGroup: MenuSubgroup[];
  totalDishes: number;
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  viewMode: "grid" | "table";
  setViewMode: (m: "grid" | "table") => void;
  activeGroupFilter: string;
  setActiveGroupFilter: (id: string) => void;
  activeSubgroupFilter: string;
  setActiveSubgroupFilter: (id: string) => void;
  onAddDish: () => void;
}) {
  return (
    <div className="rounded-2xl border border-[#ECE5D6] bg-white p-4 sm:p-5 shadow-xs space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search dishes by name, ingredients, badge, group..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-[#D5C9B3] bg-[#FAF7F0]/60 pl-9 pr-4 py-2 text-xs sm:text-sm text-[#1C241B] placeholder-[#9E9B93] focus:border-[#1C241B] focus:bg-white focus:outline-none"
          />
          <span className="absolute left-3 top-2.5 text-xs text-[#8A9A86]">🔍</span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2 text-xs text-[#8A9A86] hover:text-[#1C241B]"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-[#D5C9B3] p-0.5 bg-[#FAF7F0]">
            {(["grid", "table"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setViewMode(m)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                  viewMode === m ? "bg-white text-[#1C241B] shadow-xs" : "text-[#6E7569] hover:text-[#1C241B]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onAddDish}
            className="rounded-full bg-[#1C241B] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2C382A]"
          >
            + Add Dish
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-[#ECE5D6] pt-3 text-xs">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A8374] mr-1">Group:</span>
        <button
          type="button"
          onClick={() => setActiveGroupFilter("all")}
          className={`rounded-full px-3 py-1 font-medium transition-colors ${
            activeGroupFilter === "all" ? "bg-[#1C241B] text-white shadow-xs" : "bg-[#FAF7F0] text-[#5A6355] hover:bg-[#ECE5D6]"
          }`}
        >
          All Groups ({totalDishes})
        </button>
        {menuState.groups.map((grp) => {
          const count = menuState.items.filter((it) => it.groupId === grp.id).length;
          return (
            <button
              key={grp.id}
              type="button"
              onClick={() => setActiveGroupFilter(grp.id)}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                activeGroupFilter === grp.id ? "bg-[#1C241B] text-white shadow-xs" : "bg-[#FAF7F0] text-[#5A6355] hover:bg-[#ECE5D6]"
              }`}
            >
              {grp.name} ({count})
            </button>
          );
        })}
      </div>

      {subgroupsForActiveGroup.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#ECE5D6]/60 pt-2 text-xs">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A8374] mr-1">Subgroup:</span>
          <button
            type="button"
            onClick={() => setActiveSubgroupFilter("all")}
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              activeSubgroupFilter === "all" ? "bg-[#6d7835] text-white" : "bg-white border border-[#D5C9B3] text-[#5A6355] hover:border-[#1C241B]"
            }`}
          >
            All Subgroups
          </button>
          {subgroupsForActiveGroup.map((sub) => {
            const count = menuState.items.filter((it) => it.subgroupId === sub.id).length;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setActiveSubgroupFilter(sub.id)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                  activeSubgroupFilter === sub.id ? "bg-[#6d7835] text-white" : "bg-white border border-[#D5C9B3] text-[#5A6355] hover:border-[#1C241B]"
                }`}
              >
                {sub.name} ({count})
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
