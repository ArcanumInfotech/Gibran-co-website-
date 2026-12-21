"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type DishFormModalProps } from "./dish-form-constants";
import { useDishForm } from "./use-dish-form";
import { DishGroupSelectors } from "./dish-group-selectors";
import { DishBasicFields } from "./dish-basic-fields";
import { DishPhotoPicker } from "./dish-photo-picker";
import { DishSpecsFields } from "./dish-specs-fields";
import { DishLivePreview } from "./dish-live-preview";

export type { DishFormModalProps };

export function DishFormModal(props: DishFormModalProps) {
  const { isOpen, onClose, editItem } = props;
  const modalCardRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const form = useDishForm(props);

  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        data-lenis-prevent="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-4 md:p-6 backdrop-blur-sm overflow-hidden overscroll-contain"
        onClick={onClose}
      >
        <motion.div
          ref={modalCardRef}
          data-lenis-prevent="true"
          initial={{ scale: 0.95, y: 16, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.96, y: 12, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative flex flex-col w-full max-w-4xl h-[90vh] max-h-[92vh] overflow-hidden rounded-2xl border border-[#D5C9B3] bg-[#FAF7F0] shadow-2xl overscroll-contain"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="shrink-0 flex items-center justify-between border-b border-[#ECE5D6] bg-white px-5 py-3.5 sm:px-6 sm:py-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#9A7B4F]">
                Gibran &amp; Co. Backstage
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-light text-[#1C241B]">
                {form.isEditing ? `Edit Dish: ${editItem?.name}` : "Add New Dish to Live Menu"}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F0] text-[#1C241B] transition-colors hover:bg-[#EAE4D5]"
            >
              ✕
            </button>
          </div>

          <div
            ref={scrollContainerRef}
            tabIndex={0}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 focus:outline-none"
            style={{ WebkitOverflowScrolling: "touch", overscrollBehavior: "contain" }}
          >
            <form id="dish-form" onSubmit={form.handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                {form.errorMessage && (
                  <div className="rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700 border border-red-200">
                    {form.errorMessage}
                  </div>
                )}

                <DishGroupSelectors
                  groupId={form.groupId}
                  subgroupId={form.subgroupId}
                  setSubgroupId={form.setSubgroupId}
                  groups={form.groups}
                  availableSubgroups={form.availableSubgroups}
                  showQuickGroupInput={form.showQuickGroupInput}
                  setShowQuickGroupInput={form.setShowQuickGroupInput}
                  newGroupName={form.newGroupName}
                  setNewGroupName={form.setNewGroupName}
                  showQuickSubgroupInput={form.showQuickSubgroupInput}
                  setShowQuickSubgroupInput={form.setShowQuickSubgroupInput}
                  newSubgroupName={form.newSubgroupName}
                  setNewSubgroupName={form.setNewSubgroupName}
                  onGroupChange={form.handleGroupChange}
                  onQuickAddGroup={form.handleQuickAddGroup}
                  onQuickAddSubgroup={form.handleQuickAddSubgroup}
                />

                <DishBasicFields
                  name={form.name}
                  setName={form.setName}
                  price={form.price}
                  setPrice={form.setPrice}
                  description={form.description}
                  setDescription={form.setDescription}
                  badge={form.badge}
                  setBadge={form.setBadge}
                  selectedDietary={form.selectedDietary}
                  onToggleDietary={form.toggleDietary}
                />

                <DishPhotoPicker
                  image={form.image}
                  setImage={form.setImage}
                  imageMode={form.imageMode}
                  setImageMode={form.setImageMode}
                  uploadedFileName={form.uploadedFileName}
                  customImageUrl={form.customImageUrl}
                  setCustomImageUrl={form.setCustomImageUrl}
                  uploading={form.uploading}
                  onFileUpload={form.handleFileUpload}
                />

                <DishSpecsFields
                  ingredientsInput={form.ingredientsInput}
                  setIngredientsInput={form.setIngredientsInput}
                  winePairing={form.winePairing}
                  setWinePairing={form.setWinePairing}
                  calories={form.calories}
                  setCalories={form.setCalories}
                  prepTime={form.prepTime}
                  setPrepTime={form.setPrepTime}
                />
              </div>

              <DishLivePreview
                image={form.image}
                name={form.name}
                description={form.description}
                price={form.price}
                badge={form.badge}
                selectedDietary={form.selectedDietary}
                groupId={form.groupId}
                subgroupId={form.subgroupId}
                groups={form.groups}
                subgroups={form.subgroups}
              />
            </form>
          </div>

          <div className="shrink-0 flex items-center justify-between border-t border-[#ECE5D6] bg-white px-5 py-3.5 sm:px-6 sm:py-4">
            <button
              type="button"
              onClick={onClose}
              disabled={form.submitting}
              className="rounded-full border border-[#D5C9B3] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#5A6355] transition-colors hover:bg-[#FAF7F0]"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="dish-form"
              disabled={form.submitting}
              className="inline-flex items-center gap-2 rounded-full bg-[#1C241B] px-7 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#2C382A] hover:scale-[1.02] disabled:opacity-50"
            >
              {form.submitting ? (
                <>
                  <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Saving Dish to Firebase...</span>
                </>
              ) : (
                <span>{form.isEditing ? "Save Dish Changes" : "Publish Dish to Live Menu"}</span>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
