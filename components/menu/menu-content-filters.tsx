"use client";

import { motion } from "framer-motion";
import type { DietaryTag, MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";
import type { MenuDataState } from "@/lib/firebase-menu";

export function MenuContentFilters({
  menuState,
  activeGroup,
  activeGroupId,
  activeSubgroupId,
  activeSubgroups,
  activeDietary,
  displayedCount,
  onChangeGroup,
  onChangeSubgroup,
  onChangeDietary,
}: {
  menuState: MenuDataState;
  activeGroup: MenuGroup;
  activeGroupId: string;
  activeSubgroupId: string;
  activeSubgroups: MenuSubgroup[];
  activeDietary: DietaryTag;
  displayedCount: number;
  onChangeGroup: (groupId: string) => void;
  onChangeSubgroup: (subgroupId: string) => void;
  onChangeDietary: (tag: DietaryTag) => void;
}) {
  return (
    <>
      <div className="rounded-2xl border border-[#ECE5D6] bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#9A7B4F]">
            Select Menu Section:
          </span>
          <span className="text-xs text-[#7A8374]">
            Showing <strong className="text-[#1C241B]">{displayedCount}</strong>{" "}
            {displayedCount === 1 ? "dish" : "dishes"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5446] mb-1">
              1. Menu Group:
            </label>
            <div className="relative">
              <select
                value={activeGroupId}
                onChange={(e) => onChangeGroup(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#D5C9B3] bg-[#FAF7F0] px-3.5 py-2 text-xs font-semibold text-[#1C241B] focus:border-[#6d7835] focus:bg-white focus:outline-none pr-8 cursor-pointer shadow-xs transition-colors"
              >
                {menuState.groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({menuState.items.filter((i) => i.groupId === g.id).length} dishes)
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#7A8374]">▼</div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5446] mb-1">
              2. Subgroup:
            </label>
            <div className="relative">
              <select
                value={activeSubgroupId}
                onChange={(e) => onChangeSubgroup(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#D5C9B3] bg-[#FAF7F0] px-3.5 py-2 text-xs font-semibold text-[#1C241B] focus:border-[#6d7835] focus:bg-white focus:outline-none pr-8 cursor-pointer shadow-xs transition-colors"
              >
                <option value="all">
                  All Sections in {activeGroup.name} ({menuState.items.filter((i) => i.groupId === activeGroupId).length} dishes)
                </option>
                {activeSubgroups.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name} ({menuState.items.filter((i) => i.subgroupId === sub.id).length} dishes)
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#7A8374]">▼</div>
            </div>
          </div>
        </div>
      </div>

      {activeSubgroups.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-end gap-4 pt-1"
        >
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {activeSubgroups.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => onChangeSubgroup(sub.id)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  activeSubgroupId === sub.id ? "bg-[#1C241B] text-white" : "bg-white border border-[#D5C9B3] text-[#5A6355] hover:border-[#1C241B]"
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}
