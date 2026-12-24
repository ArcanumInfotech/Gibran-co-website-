"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";
import type { MenuDataState } from "@/lib/firebase-menu";
import { SplitText } from "@/components/motion-primitives";
import { MenuSidebarMobileHeader } from "./menu-sidebar-mobile-header";

export function MenuContentSidebar({
  menuState,
  activeGroup,
  activeGroupId,
  activeSubgroup,
  activeSubgroupId,
  openGroupIds,
  isMobileSidebarExpanded,
  setIsMobileSidebarExpanded,
  onSelectGroup,
  onSelectSubgroup,
  onToggleGroupOpen,
  className = "w-full shrink-0 lg:w-[280px] xl:w-[300px] lg:sticky lg:top-24 lg:self-start z-20",
  isMobileFullWidth = false,
}: {
  menuState: MenuDataState;
  activeGroup: MenuGroup;
  activeGroupId: string;
  activeSubgroup: MenuSubgroup | null;
  activeSubgroupId: string;
  openGroupIds: Record<string, boolean>;
  isMobileSidebarExpanded: boolean;
  setIsMobileSidebarExpanded: (fn: (prev: boolean) => boolean) => void;
  onSelectGroup: (groupId: string) => void;
  onSelectSubgroup: (groupId: string, subgroupId: string) => void;
  onToggleGroupOpen: (groupId: string) => void;
  className?: string;
  isMobileFullWidth?: boolean;
}) {
  return (
    <aside className={className}>
      <motion.div
        data-lenis-prevent="true"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`relative border border-[#ECE5D6] bg-[#F4EFE6] shadow-xs lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto lg:overscroll-contain ${
          isMobileFullWidth
            ? "rounded-none border-x-0 px-4 py-3 sm:px-6 shadow-sm"
            : "rounded-[1.75rem] p-4 sm:p-5 lg:p-6"
        }`}
        style={{ scrollbarWidth: "thin", scrollbarColor: "#D5C9B3 transparent" }}
      >
        <MenuSidebarMobileHeader
          activeGroup={activeGroup}
          activeSubgroup={activeSubgroup}
          isMobileSidebarExpanded={isMobileSidebarExpanded}
          setIsMobileSidebarExpanded={setIsMobileSidebarExpanded}
        />

        <div className="hidden lg:block">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#6E7569]">
            <span className="text-xs">🌿</span>
            <span>Culinary Curation</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-normal leading-tight text-[#1C241B]">
            <SplitText text="Our Menu" as="span" delay={0.15} immediate />
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#6E7569]">
            Browse our menu by category group, then expand each section below.
          </p>
        </div>

        <div className={`${isMobileSidebarExpanded ? "block" : "hidden"} lg:block mt-3 lg:mt-6 pt-3 lg:pt-0 border-t border-[#ECE5D6] lg:border-t-0 max-h-[60vh] overflow-y-auto overscroll-contain lg:max-h-none lg:overflow-visible`}>
          <div className="mb-3 flex items-center justify-between lg:hidden">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A8374]">
              Tap a section to view:
            </span>
            <button
              type="button"
              onClick={() => {
                setIsMobileSidebarExpanded(() => false);
                document.getElementById("menu-category-banner")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6d7835] hover:underline"
            >
              <span>Skip to dishes</span>
              <span>↓</span>
            </button>
          </div>

          <nav className="space-y-3">
            {[...menuState.groups]
              .sort((a, b) => (a.order || 0) - (b.order || 0))
              .map((group) => {
                const isGroupActive = activeGroupId === group.id;
                const isExpanded = !!openGroupIds[group.id];
                const subsForThisGroup = menuState.subgroups
                  .filter((s) => s.groupId === group.id)
                  .sort((a, b) => (a.order || 0) - (b.order || 0));
                const totalGroupDishes = menuState.items.filter((i) => i.groupId === group.id).length;

                return (
                  <div key={group.id} className="rounded-2xl border border-[#ECE5D6] bg-white/60 p-1.5 transition-colors">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectGroup(group.id);
                        onToggleGroupOpen(group.id);
                      }}
                      className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                        isGroupActive ? "bg-[#1C241B] text-white shadow-sm" : "text-[#2C3529] hover:bg-white hover:text-[#1C241B]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-sm">{group.id === "food" ? "🍽️" : group.id === "beverages" ? "🍸" : "✨"}</span>
                        <span className="tracking-wide uppercase text-[11px] font-bold">{group.name}</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${isGroupActive ? "bg-white/20 text-white" : "bg-[#FAF7F0] text-[#7A8374]"}`}>
                          {totalGroupDishes}
                        </span>
                        <span className={`text-[9px] transition-transform duration-200 ${isExpanded ? "rotate-180" : "rotate-0"}`}>▼</span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: "easeInOut" }}
                          className="overflow-hidden pl-2 pr-1 pt-1.5 pb-1 space-y-1"
                        >
                          <button
                            type="button"
                            onClick={() => onSelectSubgroup(group.id, "all")}
                            className={`group flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] transition-colors ${
                              isGroupActive && activeSubgroupId === "all"
                                ? "bg-[#6d7835] font-semibold text-white shadow-xs"
                                : "text-[#5A6355] hover:bg-white/80 hover:text-[#1C241B]"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                              <span>All {group.name}</span>
                            </span>
                            <span className="text-[10px] font-mono opacity-80">{totalGroupDishes}</span>
                          </button>

                          {subsForThisGroup.map((sub) => {
                            const isSubActive = isGroupActive && activeSubgroupId === sub.id;
                            const subCount = menuState.items.filter((i) => i.subgroupId === sub.id).length;
                            return (
                              <button
                                key={sub.id}
                                type="button"
                                onClick={() => onSelectSubgroup(group.id, sub.id)}
                                className={`group flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] transition-colors ${
                                  isSubActive ? "bg-[#6d7835] font-semibold text-white shadow-xs" : "text-[#5A6355] hover:bg-white/80 hover:text-[#1C241B]"
                                }`}
                              >
                                <span className="flex items-center gap-2 truncate">
                                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                                  <span className="truncate">{sub.name}</span>
                                </span>
                                <span className="text-[10px] font-mono opacity-80 shrink-0 ml-1">{subCount}</span>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
          </nav>

          <div className="mt-6 lg:mt-8 flex items-center justify-between border-t border-[#EAE3D4] pt-4">
            <span className="font-script text-xl text-[#7A8A76]">Seasonal organic produce</span>
            <span className="text-sm text-[#8A9A86]">🍃</span>
          </div>
        </div>
      </motion.div>
    </aside>
  );
}
