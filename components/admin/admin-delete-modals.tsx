"use client";

import { motion, AnimatePresence } from "framer-motion";

export function ConfirmDeleteModal({
  isOpen,
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
}: {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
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
          onClick={onCancel}
        >
          <motion.div
            data-lenis-prevent="true"
            initial={{ scale: 0.95, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 12 }}
            className="w-full max-w-sm rounded-2xl border border-[#D5C9B3] bg-white p-6 shadow-2xl text-center overscroll-contain"
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 text-xl font-bold mb-4">
              ⚠️
            </div>
            <h3 className="font-serif text-lg font-normal text-[#1C241B]">{title}</h3>
            <p className="mt-2 text-xs text-[#6E7569] leading-relaxed">{description}</p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-full border border-[#D5C9B3] px-4 py-2 text-xs font-semibold text-[#5A6355] hover:bg-[#FAF7F0]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="rounded-full bg-red-600 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow hover:bg-red-700"
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AdminAllModalsToastAndDeletes({
  itemToDelete,
  groupToDelete,
  subgroupToDelete,
  toastMessage,
  onCancelItem,
  onConfirmItem,
  onCancelGroup,
  onConfirmGroup,
  onCancelSubgroup,
  onConfirmSubgroup,
}: {
  itemToDelete: { name: string } | null;
  groupToDelete: { name: string } | null;
  subgroupToDelete: { name: string } | null;
  toastMessage: string | null;
  onCancelItem: () => void;
  onConfirmItem: () => void;
  onCancelGroup: () => void;
  onConfirmGroup: () => void;
  onCancelSubgroup: () => void;
  onConfirmSubgroup: () => void;
}) {
  return (
    <>
      <ConfirmDeleteModal
        isOpen={!!itemToDelete}
        title={`Delete “${itemToDelete?.name || ""}”?`}
        description="This item will be permanently removed from the live public food menu."
        confirmLabel="Yes, Delete Dish"
        onCancel={onCancelItem}
        onConfirm={onConfirmItem}
      />
      <ConfirmDeleteModal
        isOpen={!!groupToDelete}
        title={`Delete Group “${groupToDelete?.name || ""}”?`}
        description="Deleting this group will also remove its subgroups and all dishes inside them."
        confirmLabel="Delete Group"
        onCancel={onCancelGroup}
        onConfirm={onConfirmGroup}
      />
      <ConfirmDeleteModal
        isOpen={!!subgroupToDelete}
        title={`Delete Subgroup “${subgroupToDelete?.name || ""}”?`}
        description="Deleting this subgroup will also remove all dishes inside it."
        confirmLabel="Delete Subgroup"
        onCancel={onCancelSubgroup}
        onConfirm={onConfirmSubgroup}
      />
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-[#1C241B]/20 bg-[#162115] px-5 py-3 text-xs font-medium text-white shadow-2xl backdrop-blur-md"
          >
            <span className="text-emerald-400">✓</span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
