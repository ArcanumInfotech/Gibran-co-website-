"use client";

import type { MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";

export function DishGroupSelectors({
  groupId,
  subgroupId,
  setSubgroupId,
  groups,
  availableSubgroups,
  showQuickGroupInput,
  setShowQuickGroupInput,
  newGroupName,
  setNewGroupName,
  showQuickSubgroupInput,
  setShowQuickSubgroupInput,
  newSubgroupName,
  setNewSubgroupName,
  onGroupChange,
  onQuickAddGroup,
  onQuickAddSubgroup,
}: {
  groupId: string;
  subgroupId: string;
  setSubgroupId: (id: string) => void;
  groups: MenuGroup[];
  availableSubgroups: MenuSubgroup[];
  showQuickGroupInput: boolean;
  setShowQuickGroupInput: (v: boolean) => void;
  newGroupName: string;
  setNewGroupName: (v: string) => void;
  showQuickSubgroupInput: boolean;
  setShowQuickSubgroupInput: (v: boolean) => void;
  newSubgroupName: string;
  setNewSubgroupName: (v: string) => void;
  onGroupChange: (newGrpId: string) => void;
  onQuickAddGroup: () => void;
  onQuickAddSubgroup: () => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 bg-white/70 p-4 rounded-xl border border-[#ECE5D6]">
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#4A5446]">
            1. Menu Group *
          </label>
          <button
            type="button"
            onClick={() => setShowQuickGroupInput(!showQuickGroupInput)}
            className="text-[10px] font-bold text-[#6d7835] hover:underline"
          >
            {showQuickGroupInput ? "Cancel" : "+ New Group"}
          </button>
        </div>

        {showQuickGroupInput ? (
          <div className="flex gap-1.5">
            <input
              type="text"
              placeholder="e.g. Shisha or Desserts"
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              className="flex-1 rounded-lg border border-[#6d7835] bg-white px-3 py-1.5 text-xs text-[#1C241B] focus:outline-none"
            />
            <button
              type="button"
              onClick={onQuickAddGroup}
              className="rounded-lg bg-[#1C241B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2C382A]"
            >
              Add
            </button>
          </div>
        ) : (
          <select
            value={groupId}
            onChange={(e) => onGroupChange(e.target.value)}
            className="w-full rounded-xl border border-[#D5C9B3] bg-white px-3.5 py-2 text-xs font-medium text-[#1C241B] focus:border-[#6d7835] focus:outline-none"
          >
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#4A5446]">
            2. Subgroup *
          </label>
          <button
            type="button"
            onClick={() => setShowQuickSubgroupInput(!showQuickSubgroupInput)}
            className="text-[10px] font-bold text-[#6d7835] hover:underline"
          >
            {showQuickSubgroupInput ? "Cancel" : "+ New Subgroup"}
          </button>
        </div>

        {showQuickSubgroupInput ? (
          <div className="flex gap-1.5">
            <input
              type="text"
              placeholder="e.g. Cold Mezze"
              value={newSubgroupName}
              onChange={(e) => setNewSubgroupName(e.target.value)}
              className="flex-1 rounded-lg border border-[#6d7835] bg-white px-3 py-1.5 text-xs text-[#1C241B] focus:outline-none"
            />
            <button
              type="button"
              onClick={onQuickAddSubgroup}
              className="rounded-lg bg-[#1C241B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2C382A]"
            >
              Add
            </button>
          </div>
        ) : (
          <select
            value={subgroupId}
            onChange={(e) => setSubgroupId(e.target.value)}
            className="w-full rounded-xl border border-[#D5C9B3] bg-white px-3.5 py-2 text-xs font-medium text-[#1C241B] focus:border-[#6d7835] focus:outline-none"
          >
            {availableSubgroups.length === 0 ? (
              <option value="">No subgroups yet — click + New Subgroup</option>
            ) : (
              availableSubgroups.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))
            )}
          </select>
        )}
      </div>
    </div>
  );
}
