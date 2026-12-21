"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";
import { AdminSubgroupModal } from "./admin-subgroup-modal";

export function AdminGroupModals({
  isLoading,
  groups,
  isAddGroupModalOpen,
  setIsAddGroupModalOpen,
  editingGroup,
  groupFormName,
  setGroupFormName,
  groupFormDesc,
  setGroupFormDesc,
  onSaveGroup,
  isAddSubgroupModalOpen,
  setIsAddSubgroupModalOpen,
  editingSubgroup,
  targetGroupIdForSubgroup,
  setTargetGroupIdForSubgroup,
  subgroupFormName,
  setSubgroupFormName,
  subgroupFormDesc,
  setSubgroupFormDesc,
  onSaveSubgroup,
}: {
  isLoading: boolean;
  groups: MenuGroup[];
  isAddGroupModalOpen: boolean;
  setIsAddGroupModalOpen: (v: boolean) => void;
  editingGroup: MenuGroup | null;
  groupFormName: string;
  setGroupFormName: (v: string) => void;
  groupFormDesc: string;
  setGroupFormDesc: (v: string) => void;
  onSaveGroup: (e: React.FormEvent) => void;
  isAddSubgroupModalOpen: boolean;
  setIsAddSubgroupModalOpen: (v: boolean) => void;
  editingSubgroup: MenuSubgroup | null;
  targetGroupIdForSubgroup: string;
  setTargetGroupIdForSubgroup: (v: string) => void;
  subgroupFormName: string;
  setSubgroupFormName: (v: string) => void;
  subgroupFormDesc: string;
  setSubgroupFormDesc: (v: string) => void;
  onSaveSubgroup: (e: React.FormEvent) => void;
}) {
  return (
    <>
      <AnimatePresence>
        {isAddGroupModalOpen && (
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overscroll-contain"
            onClick={() => setIsAddGroupModalOpen(false)}
          >
            <motion.div
              data-lenis-prevent="true"
              initial={{ scale: 0.95, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              className="w-full max-w-md rounded-2xl border border-[#D5C9B3] bg-white p-6 shadow-2xl overscroll-contain"
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
            >
              <h3 className="font-serif text-xl font-normal text-[#1C241B]">
                {editingGroup ? "Edit Menu Group" : "Create New Menu Group"}
              </h3>
              <p className="mt-1 text-xs text-[#7A8374]">
                Top-level grouping for your menu (e.g. Food Menu, Beverages, Desserts, Shisha).
              </p>

              <form onSubmit={onSaveGroup} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1">
                    Group Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Beverages or Shisha Lounge"
                    value={groupFormName}
                    onChange={(e) => setGroupFormName(e.target.value)}
                    className="w-full rounded-xl border border-[#D5C9B3] bg-white px-3.5 py-2 text-xs text-[#1C241B] focus:border-[#6d7835] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1">
                    Description (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Brief curatorial note about this group..."
                    value={groupFormDesc}
                    onChange={(e) => setGroupFormDesc(e.target.value)}
                    className="w-full rounded-xl border border-[#D5C9B3] bg-white px-3.5 py-2 text-xs text-[#1C241B] focus:border-[#6d7835] focus:outline-none"
                  />
                </div>
                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddGroupModalOpen(false)}
                    className="rounded-full border border-[#D5C9B3] px-4 py-1.5 text-xs font-semibold text-[#5A6355] hover:bg-[#FAF7F0]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="rounded-full bg-[#1C241B] px-5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow hover:bg-[#2C382A]"
                  >
                    {editingGroup ? "Save Changes" : "Create Group"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AdminSubgroupModal
        isOpen={isAddSubgroupModalOpen}
        isLoading={isLoading}
        groups={groups}
        editingSubgroup={editingSubgroup}
        targetGroupIdForSubgroup={targetGroupIdForSubgroup}
        setTargetGroupIdForSubgroup={setTargetGroupIdForSubgroup}
        subgroupFormName={subgroupFormName}
        setSubgroupFormName={setSubgroupFormName}
        subgroupFormDesc={subgroupFormDesc}
        setSubgroupFormDesc={setSubgroupFormDesc}
        onClose={() => setIsAddSubgroupModalOpen(false)}
        onSaveSubgroup={onSaveSubgroup}
      />
    </>
  );
}
