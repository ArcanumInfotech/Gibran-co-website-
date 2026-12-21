"use client";

import { motion, AnimatePresence } from "framer-motion";
import { TableSelectionBar } from "@/components/menu/table-selection-bar";
import { DishModal } from "@/components/menu/dish-modal";
import { ReservationModal } from "@/components/menu/reservation-modal";
import { SearchModal } from "@/components/menu/search-modal";
import type { MenuItem } from "@/lib/full-menu-data";

export function FullMenuModals({
  toastMessage,
  selectedDish,
  setSelectedDish,
  isReservationOpen,
  setIsReservationOpen,
  isSearchOpen,
  setIsSearchOpen,
  onAddToSelection,
  onReserveClick,
}: {
  toastMessage: string | null;
  selectedDish: MenuItem | null;
  setSelectedDish: (d: MenuItem | null) => void;
  isReservationOpen: boolean;
  setIsReservationOpen: (v: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (v: boolean) => void;
  onAddToSelection: (d: MenuItem) => void;
  onReserveClick: () => void;
}) {
  return (
    <>
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#1C241B] text-white px-5 py-2.5 text-xs font-medium shadow-2xl border border-white/15 backdrop-blur-md"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <TableSelectionBar onReserveClick={onReserveClick} />

      {selectedDish && (
        <DishModal
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onAddToSelection={onAddToSelection}
        />
      )}

      {isReservationOpen && (
        <ReservationModal
          isOpen={isReservationOpen}
          onClose={() => setIsReservationOpen(false)}
        />
      )}

      {isSearchOpen && (
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectDish={(dish) => {
            setSelectedDish(dish);
            setIsSearchOpen(false);
          }}
        />
      )}
    </>
  );
}
