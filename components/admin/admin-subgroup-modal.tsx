"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";

export function AdminSubgroupModal({
  isOpen,
  isLoading,
  groups,
  editingSubgroup,
  targetGroupIdForSubgroup,
  setTargetGroupIdForSubgroup,
  subgroupFormName,
  setSubgroupFormName,
  subgroupFormDesc,
  setSubgroupFormDesc,
  onClose,
  onSaveSubgroup,
}: {
  isOpen: boolean;
  isLoading: boolean;
  groups: MenuGroup[];
  editingSubgroup: MenuSubgroup | null;
  targetGroupIdForSubgroup: string;
  setTargetGroupIdForSubgroup: (v: string) => void;
  subgroupFormName: string;
  setSubgroupFormName: (v: string) => void;
  subgroupFormDesc: string;
  setSubgroupFormDesc: (v: string) => void;
  onClose: () => void;
  onSaveSubgroup: (e: React.FormEvent) => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          data-lenis-prevent="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overscroll-contain"
          onClick={onClose}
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
              {editingSubgroup ? "Edit Subgroup" : "Create New Subgroup"}
            </h3>
            <p className="mt-1 text-xs text-[#7A8374]">
              Subgroup category under a parent group (e.g. Starters, Main Courses, Mocktails).
            </p>

            <form onSubmit={onSaveSubgroup} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1">
                  Parent Group *
                </label>
                <select
                  value={targetGroupIdForSubgroup}
                  onChange={(e) => setTargetGroupIdForSubgroup(e.target.value)}
                  className="w-full rounded-xl border border-[#D5C9B3] bg-white px-3.5 py-2 text-xs font-medium text-[#1C241B] focus:border-[#6d7835] focus:outline-none"
                >
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1">
                  Subgroup Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hot Appetizers or Artisanal Pizzas"
                  value={subgroupFormName}
                  onChange={(e) => setSubgroupFormName(e.target.value)}
                  className="w-full rounded-xl border border-[#D5C9B3] bg-white px-3.5 py-2 text-xs text-[#1C241B] focus:border-[#6d7835] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5446] mb-1">
                  Description (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Culinary subtitle for this subgroup..."
                  value={subgroupFormDesc}
                  onChange={(e) => setSubgroupFormDesc(e.target.value)}
                  className="w-full rounded-xl border border-[#D5C9B3] bg-white px-3.5 py-2 text-xs text-[#1C241B] focus:border-[#6d7835] focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#D5C9B3] px-4 py-1.5 text-xs font-semibold text-[#5A6355] hover:bg-[#FAF7F0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="rounded-full bg-[#1C241B] px-5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow hover:bg-[#2C382A]"
                >
                  {editingSubgroup ? "Save Changes" : "Create Subgroup"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
