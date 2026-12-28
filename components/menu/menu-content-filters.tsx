"use client";

import { motion } from "framer-motion";
import type { DietaryTag, MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";
import type { MenuDataState } from "@/lib/firebase-menu";
import { MenuSectionSelect } from "./menu-section-select";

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
  const hasDistinctSubgroups =
    activeSubgroups.length > 1 ||
    (activeSubgroups.length === 1 &&
      activeSubgroups[0].name.toLowerCase() !== activeGroup.name.toLowerCase());

  return (
    <>
      <div className="flex items-center justify-between px-1 lg:hidden">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#9A7B4F]">
          {activeGroup.name}
        </span>
        <span className="text-xs text-[#7A8374]">
          Showing <strong className="text-[#1C241B]">{displayedCount}</strong>{" "}
          {displayedCount === 1 ? "dish" : "dishes"}
        </span>
      </div>

      <div className="hidden lg:block rounded-2xl border border-[#ECE5D6] bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#9A7B4F]">
            Select Menu Section:
          </span>
          <span className="text-xs text-[#7A8374]">
            Showing <strong className="text-[#1C241B]">{displayedCount}</strong>{" "}
            {displayedCount === 1 ? "dish" : "dishes"}
          </span>
        </div>

        <div className={`grid grid-cols-1 ${hasDistinctSubgroups ? "sm:grid-cols-2" : ""} gap-3`}>
          <MenuSectionSelect
            label="1. Menu Group:"
            value={activeGroupId}
            options={menuState.groups.map((g) => ({
              id: g.id,
              label: g.name,
              count: menuState.items.filter((i) => i.groupId === g.id).length,
            }))}
            onChange={onChangeGroup}
          />

          {hasDistinctSubgroups && (
            <MenuSectionSelect
              label="2. Subgroup:"
              value={activeSubgroupId}
              options={[
                {
                  id: "all",
                  label: `All Sections in ${activeGroup.name}`,
                  count: menuState.items.filter((i) => i.groupId === activeGroupId).length,
                },
                ...activeSubgroups.map((sub) => ({
                  id: sub.id,
                  label: sub.name,
                  count: menuState.items.filter(
                    (i) => i.groupId === activeGroupId && i.subgroupId === sub.id
                  ).length,
                })),
              ]}
              onChange={onChangeSubgroup}
            />
          )}
        </div>
      </div>

      {hasDistinctSubgroups && (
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
