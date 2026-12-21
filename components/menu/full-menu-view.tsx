"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { TableSelectionBar } from "@/components/menu/table-selection-bar";
import { type MenuItem } from "@/lib/full-menu-data";
import { MenuHeader } from "@/components/menu/menu-header";
import { MenuFooter } from "@/components/menu/menu-footer";
import { DishModal } from "@/components/menu/dish-modal";
import { ReservationModal } from "@/components/menu/reservation-modal";
import { SearchModal } from "@/components/menu/search-modal";
import { FullMenuSidebar } from "@/components/menu/full-menu-sidebar";
import { FullMenuBannerAndFilters } from "@/components/menu/full-menu-banner";
import { FullMenuDishCard } from "@/components/menu/full-menu-dish-card";
import { useFullMenuState } from "@/components/menu/use-full-menu";

export function FullMenuView({
  isModal = false,
  onClose,
}: {
  isModal?: boolean;
  onClose?: () => void;
}) {
  const router = useRouter();
  const {
    menuState,
    activeGroupId,
    setActiveGroupId,
    activeSubgroupId,
    setActiveSubgroupId,
    openGroupIds,
    setOpenGroupIds,
    toggleGroupOpen,
    activeDietary,
    setActiveDietary,
    activeGroup,
    activeSubgroups,
    activeSubgroup,
    filteredItems,
    bannerImage,
    toastMessage,
    selectedDishes,
    handleAddToSelection,
    handleUpdateQuantity,
  } = useFullMenuState();

  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlayingBannerVideo, setIsPlayingBannerVideo] = useState(false);

  const containerClasses = isModal
    ? "fixed inset-0 z-50 overflow-y-auto bg-[#FAF7F0] font-sans text-[#1C241B]"
    : "min-h-screen bg-[#FAF7F0] font-sans text-[#1C241B]";

  return (
    <div className={containerClasses}>
      {/* Optional Modal Top Bar */}
      {isModal && (
        <div className="sticky top-0 z-50 flex items-center justify-between border-b border-[#ECE5D6] bg-[#FAF7F0] px-6 py-2.5 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm font-semibold tracking-wide">
              GIBRAN &amp; CO.
            </span>
            <span className="text-xs text-[#8A9A86]">• Full Menu</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7F0] text-xs font-bold text-[#1C241B] hover:bg-[#EAE4D5] transition-colors"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <MenuHeader
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* 2-Column Layout */}
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          {/* LEFT SIDEBAR: GROUPS & SUBGROUPS DROPDOWN */}
          <FullMenuSidebar
            menuState={menuState}
            activeGroupId={activeGroupId}
            activeSubgroupId={activeSubgroupId}
            openGroupIds={openGroupIds}
            onSelectGroup={(groupId) => {
              setActiveGroupId(groupId);
              setActiveSubgroupId("all");
            }}
            onSelectSubgroup={(groupId, subgroupId) => {
              setActiveGroupId(groupId);
              setActiveSubgroupId(subgroupId);
            }}
            onToggleGroupOpen={toggleGroupOpen}
          />

          {/* RIGHT CONTENT AREA */}
          <main className="min-w-0 flex-1 space-y-6">
            <FullMenuBannerAndFilters
              menuState={menuState}
              activeGroup={activeGroup}
              activeGroupId={activeGroupId}
              activeSubgroup={activeSubgroup}
              activeSubgroupId={activeSubgroupId}
              activeSubgroups={activeSubgroups}
              activeDietary={activeDietary}
              filteredCount={filteredItems.length}
              bannerImage={bannerImage}
              isPlayingBannerVideo={isPlayingBannerVideo}
              onToggleBannerVideo={() => setIsPlayingBannerVideo(!isPlayingBannerVideo)}
              onChangeGroup={(nextG) => {
                setActiveGroupId(nextG);
                setActiveSubgroupId("all");
                setOpenGroupIds((prev) => ({ ...prev, [nextG]: true }));
              }}
              onChangeSubgroup={setActiveSubgroupId}
              onChangeDietary={setActiveDietary}
            />

            {/* DISH GRID */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.length === 0 ? (
                <div className="col-span-full rounded-2xl border-2 border-dashed border-[#D5C9B3] bg-white/70 p-12 text-center">
                  <span className="text-3xl block mb-2">🌿</span>
                  <h3 className="font-serif text-lg font-normal text-[#1C241B]">
                    No Dishes in this Section Yet
                  </h3>
                  <p className="mt-1 text-xs text-[#7A8374] max-w-sm mx-auto leading-relaxed">
                    {activeSubgroup
                      ? `We are curating fresh creations for ${activeSubgroup.name}. Check back shortly.`
                      : `No dishes found for ${activeGroup.name} under current filters.`}
                  </p>
                </div>
              ) : (
                filteredItems.map((dish) => (
                  <FullMenuDishCard
                    key={dish.id}
                    dish={dish}
                    defaultCurrency={menuState.brand?.currency}
                    selectedDishes={selectedDishes}
                    onSelectDish={setSelectedDish}
                    onAddToSelection={handleAddToSelection}
                    onUpdateQuantity={handleUpdateQuantity}
                  />
                ))
              )}
            </div>
          </main>
        </div>

        <MenuFooter />
      </div>

      {/* Toast Notification */}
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

      {/* Floating Table Selection Bar */}
      <TableSelectionBar
        onReserveClick={() => {
          if (isModal) {
            setIsReservationOpen(true);
          } else {
            router.push("/reservation");
          }
        }}
      />

      {/* Modals */}
      {selectedDish && (
        <DishModal
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onAddToSelection={handleAddToSelection}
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
    </div>
  );
}
