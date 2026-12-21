"use client";

import type { MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";
import type { MenuDataState } from "@/lib/firebase-menu";

export function AdminStructureTab({
  menuState,
  onAddNewGroup,
  onEditGroup,
  onDeleteGroup,
  onAddSubgroup,
  onEditSubgroup,
  onDeleteSubgroup,
  onViewSubgroupDishes,
}: {
  menuState: MenuDataState;
  onAddNewGroup: () => void;
  onEditGroup: (g: MenuGroup) => void;
  onDeleteGroup: (g: MenuGroup) => void;
  onAddSubgroup: (groupId: string) => void;
  onEditSubgroup: (groupId: string, sub: MenuSubgroup) => void;
  onDeleteSubgroup: (sub: MenuSubgroup) => void;
  onViewSubgroupDishes: (groupId: string, subgroupId: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-white p-4 sm:p-5 rounded-2xl border border-[#ECE5D6] shadow-xs">
        <div>
          <h3 className="font-serif text-lg font-normal text-[#1C241B]">
            Menu Hierarchy Architecture
          </h3>
          <p className="text-xs text-[#7A8374] mt-0.5">
            Organize dishes into primary Groups (e.g. Food, Beverages) and Subgroups (e.g. Starters, Mains).
          </p>
        </div>
        <button
          type="button"
          onClick={onAddNewGroup}
          className="rounded-full bg-[#1C241B] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow hover:bg-[#2C382A]"
        >
          + Add New Group
        </button>
      </div>

      <div className="space-y-6">
        {menuState.groups.map((group) => {
          const groupSubgroups = menuState.subgroups.filter((s) => s.groupId === group.id);
          const groupDishesCount = menuState.items.filter((it) => it.groupId === group.id).length;

          return (
            <div key={group.id} className="rounded-2xl border border-[#D5C9B3] bg-white p-5 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECE5D6] pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#9A7B4F]">Group</span>
                    <span className="text-xs rounded-full bg-[#FAF7F0] border border-[#ECE5D6] px-2 py-0.5 text-[#5A6355] font-mono">
                      {groupDishesCount} total dishes
                    </span>
                  </div>
                  <h4 className="font-serif text-xl font-normal text-[#1C241B] mt-0.5">{group.name}</h4>
                  {group.description && <p className="text-xs text-[#7A8374]">{group.description}</p>}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onAddSubgroup(group.id)}
                    className="rounded-full bg-[#6d7835] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#5b642c]"
                  >
                    + Add Subgroup
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditGroup(group)}
                    className="rounded-full border border-[#D5C9B3] px-3 py-1.5 text-xs font-medium text-[#5A6355] hover:bg-[#FAF7F0]"
                  >
                    Edit Group
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteGroup(group)}
                    className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A8374] block mb-2">
                  Subgroups in {group.name} ({groupSubgroups.length}):
                </span>

                {groupSubgroups.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[#D5C9B3] p-4 text-center text-xs text-[#7A8374]">
                    No subgroups under this group yet. Click <strong>+ Add Subgroup</strong> to create one.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {groupSubgroups.map((sub) => {
                      const subDishCount = menuState.items.filter((it) => it.subgroupId === sub.id).length;
                      return (
                        <div key={sub.id} className="rounded-xl border border-[#ECE5D6] bg-[#FAF7F0]/60 p-3.5 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between">
                              <h5 className="font-serif text-base font-normal text-[#1C241B]">{sub.name}</h5>
                              <span className="text-[10px] font-mono rounded bg-white px-1.5 py-0.5 border border-[#ECE5D6] text-[#6E7569]">
                                {subDishCount} dishes
                              </span>
                            </div>
                            {sub.description && <p className="mt-1 text-[11px] text-[#7A8374] line-clamp-2">{sub.description}</p>}
                          </div>

                          <div className="mt-3 flex items-center justify-between border-t border-[#ECE5D6] pt-2 text-xs">
                            <button
                              type="button"
                              onClick={() => onViewSubgroupDishes(group.id, sub.id)}
                              className="font-medium text-[#6d7835] hover:underline text-[11px]"
                            >
                              View Dishes →
                            </button>
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => onEditSubgroup(group.id, sub)}
                                className="text-[11px] text-[#5A6355] hover:text-[#1C241B]"
                              >
                                Edit
                              </button>
                              <span className="text-[#D5C9B3]">|</span>
                              <button
                                type="button"
                                onClick={() => onDeleteSubgroup(sub)}
                                className="text-[11px] text-red-600 hover:text-red-800"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
