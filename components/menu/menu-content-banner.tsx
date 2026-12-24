"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { DietaryTag, MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";
import type { MenuDataState } from "@/lib/firebase-menu";
import { MenuContentFilters } from "./menu-content-filters";

export function MenuContentBannerAndFilters({
  menuState,
  activeGroup,
  activeGroupId,
  activeSubgroup,
  activeSubgroupId,
  activeSubgroups,
  activeDietary,
  displayedCount,
  bannerImage,
  isPlayingBannerVideo,
  onToggleBannerVideo,
  onChangeGroup,
  onChangeSubgroup,
  onChangeDietary,
  mobileSidebar,
}: {
  menuState: MenuDataState;
  activeGroup: MenuGroup;
  activeGroupId: string;
  activeSubgroup: MenuSubgroup | null;
  activeSubgroupId: string;
  activeSubgroups: MenuSubgroup[];
  activeDietary: DietaryTag;
  displayedCount: number;
  bannerImage: string;
  isPlayingBannerVideo: boolean;
  onToggleBannerVideo: () => void;
  onChangeGroup: (groupId: string) => void;
  onChangeSubgroup: (subgroupId: string) => void;
  onChangeDietary: (tag: DietaryTag) => void;
  mobileSidebar?: ReactNode;
}) {
  return (
    <>
      <div
        id="menu-category-banner"
        className="relative min-h-[220px] overflow-hidden rounded-[1.75rem] border border-[#ECE5D6]/30 bg-[#161D15] text-white shadow-md sm:min-h-[240px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeGroupId}-${activeSubgroupId}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
          >
            <div className="absolute inset-y-0 right-0 z-0 w-full sm:w-3/5 lg:w-7/12 overflow-hidden">
              {isPlayingBannerVideo ? (
                <video src="/video/cake.mp4" autoPlay loop muted playsInline className="h-full w-full object-cover" />
              ) : (
                <Image
                  src={bannerImage}
                  alt={activeSubgroup?.name || activeGroup.name}
                  fill
                  priority
                  unoptimized
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-editorial hover:scale-108"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-[#161D15] via-[#161D15]/85 to-transparent sm:w-2/3" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161D15] via-transparent to-transparent h-20 bottom-0 top-auto sm:hidden" />
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.92 }}
              onClick={onToggleBannerVideo}
              aria-label="Toggle motion preview"
              className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#6d7835] text-white shadow-md backdrop-blur-md transition-all hover:bg-[#5b642c]"
            >
              {isPlayingBannerVideo ? (
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg className="h-3.5 w-3.5 fill-current translate-x-0.5" viewBox="0 0 24 24">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              )}
            </motion.button>

            <div className="relative z-10 flex h-full flex-col justify-center p-6 sm:max-w-md sm:p-8 lg:p-9">
              <span className="inline-block self-start rounded-full border border-white/20 bg-black/40 px-3.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
                {activeGroup.name}
              </span>
              <span className="mt-4 block text-[10px] font-bold uppercase tracking-[0.24em] text-[#C5A880]">
                {activeSubgroup ? `${activeGroup.name} • ${activeSubgroup.name}` : "CURATED COLLECTION"}
              </span>
              <h1 className="mt-1 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl lg:text-[42px]">
                {activeSubgroup?.name || activeGroup.name}
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                {activeSubgroup?.description || activeGroup.description || "A refined selection of authentic Levantine specialties."}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {mobileSidebar}

      <MenuContentFilters
        menuState={menuState}
        activeGroup={activeGroup}
        activeGroupId={activeGroupId}
        activeSubgroupId={activeSubgroupId}
        activeSubgroups={activeSubgroups}
        activeDietary={activeDietary}
        displayedCount={displayedCount}
        onChangeGroup={onChangeGroup}
        onChangeSubgroup={onChangeSubgroup}
        onChangeDietary={onChangeDietary}
      />
    </>
  );
}
