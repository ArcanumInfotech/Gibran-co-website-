"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { TableSelectionBar } from "@/components/menu/table-selection-bar";
import type { MenuDataState } from "@/lib/firebase-menu";
import { DishModal } from "@/components/menu/dish-modal";
import { ReservationModal } from "@/components/menu/reservation-modal";
import { SearchModal } from "@/components/menu/search-modal";
import { EASE_EDITORIAL } from "@/components/motion-primitives";
import { useMenuContentState } from "./use-menu-content";
import { MenuContentSidebar } from "./menu-content-sidebar";
import { MenuContentBannerAndFilters } from "./menu-content-banner";
import { MenuContentDishCard } from "./menu-content-dish-card";
import { MenuSkeleton } from "./menu-skeleton";

const gridVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
};

export function MenuContent({
  initialMenuState,
}: {
  initialMenuState?: MenuDataState | null;
} = {}) {
  const router = useRouter();
  const state = useMenuContentState(initialMenuState);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlayingBannerVideo, setIsPlayingBannerVideo] = useState(false);

  if (state.isLoading) {
    return <MenuSkeleton />;
  }

  const sidebarProps = {
    menuState: state.menuState,
    activeGroup: state.activeGroup,
    activeGroupId: state.activeGroupId,
    activeSubgroup: state.activeSubgroup,
    activeSubgroupId: state.activeSubgroupId,
    openGroupIds: state.openGroupIds,
    isMobileSidebarExpanded: state.isMobileSidebarExpanded,
    setIsMobileSidebarExpanded: state.setIsMobileSidebarExpanded,
    onSelectGroup: (groupId: string) => {
      state.setActiveGroupId(groupId);
      state.setActiveSubgroupId("all");
    },
    onSelectSubgroup: state.handleSelectSubgroup,
    onToggleGroupOpen: state.toggleGroupOpen,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6E7569] hover:text-[#6d7835] transition-colors group"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1.5 text-sm">←</span>
            <span>Return to Home</span>
          </Link>
        </motion.div>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-8 xl:gap-10">
          <MenuContentSidebar
            className="hidden lg:block w-full shrink-0 lg:w-[280px] xl:w-[300px] lg:sticky lg:top-24 lg:self-start z-20"
            {...sidebarProps}
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 flex-1 space-y-6"
          >
            <MenuContentBannerAndFilters
              menuState={state.menuState}
              activeGroup={state.activeGroup}
              activeGroupId={state.activeGroupId}
              activeSubgroup={state.activeSubgroup}
              activeSubgroupId={state.activeSubgroupId}
              activeSubgroups={state.activeSubgroups}
              activeDietary={state.activeDietary}
              displayedCount={state.displayedDishes.length}
              bannerImage={state.bannerImage}
              isPlayingBannerVideo={isPlayingBannerVideo}
              onToggleBannerVideo={() => setIsPlayingBannerVideo((p) => !p)}
              onChangeGroup={(nextG) => {
                state.setActiveGroupId(nextG);
                state.setActiveSubgroupId("all");
                state.setOpenGroupIds({ [nextG]: true });
              }}
              onChangeSubgroup={state.setActiveSubgroupId}
              onChangeDietary={state.setActiveDietary}
              mobileSidebar={
                <MenuContentSidebar
                  isMobileFullWidth
                  className="lg:hidden sticky top-20 sm:top-24 -mx-4 sm:-mx-6 w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] z-30"
                  {...sidebarProps}
                />
              }
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={`${state.activeGroupId}-${state.activeSubgroupId}-${state.activeDietary}`}
                variants={gridVariants}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -12, transition: { duration: 0.3, ease: EASE_EDITORIAL } }}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {state.displayedDishes.length === 0 ? (
                  <div className="col-span-full rounded-2xl border-2 border-dashed border-[#D5C9B3] bg-white/70 p-12 text-center">
                    <span className="text-3xl block mb-2">🌿</span>
                    <h3 className="font-serif text-lg font-normal text-[#1C241B]">
                      No Dishes in this Section Yet
                    </h3>
                    <p className="mt-1 text-xs text-[#7A8374] max-w-sm mx-auto leading-relaxed">
                      {state.activeSubgroup
                        ? `We are curating fresh creations for ${state.activeSubgroup.name}. Add new dishes anytime via the Admin Portal.`
                        : `No dishes found for ${state.activeGroup.name} under current filters.`}
                    </p>
                  </div>
                ) : (
                  state.displayedDishes.map((dish) => (
                    <MenuContentDishCard
                      key={dish.id}
                      dish={dish}
                      defaultCurrency={state.menuState.brand?.currency}
                      selectedDishes={state.selectedDishes}
                      onSelectDish={state.setSelectedDish}
                      onAddToSelection={state.handleAddToSelection}
                      onUpdateQuantity={state.handleUpdateQuantity}
                    />
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {state.toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-24 sm:top-28 inset-x-4 z-50 flex justify-center pointer-events-none"
          >
            <div className="max-w-sm rounded-full bg-[#1C241B]/95 text-white px-5 py-2.5 text-center text-xs font-medium shadow-2xl border border-white/15 backdrop-blur-md">
              {state.toastMessage}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <TableSelectionBar onReserveClick={() => router.push("/reservation")} />

      {state.selectedDish && (
        <DishModal
          dish={state.selectedDish}
          onClose={() => state.setSelectedDish(null)}
          onAddToSelection={state.handleAddToSelection}
        />
      )}

      {isReservationOpen && (
        <ReservationModal isOpen={isReservationOpen} onClose={() => setIsReservationOpen(false)} />
      )}

      {isSearchOpen && (
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectDish={(dish) => {
            state.setSelectedDish(dish);
            setIsSearchOpen(false);
          }}
        />
      )}
    </motion.div>
  );
}
