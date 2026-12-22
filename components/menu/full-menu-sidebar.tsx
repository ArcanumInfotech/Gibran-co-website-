"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { MenuDataState } from "@/lib/firebase-menu";

export function FullMenuSidebar({
  menuState,
  activeGroupId,
  activeSubgroupId,
  openGroupIds,
  onSelectGroup,
  onSelectSubgroup,
  onToggleGroupOpen,
}: {
  menuState: MenuDataState;
  activeGroupId: string;
  activeSubgroupId: string;
  openGroupIds: Record<string, boolean>;
  onSelectGroup: (groupId: string) => void;
  onSelectSubgroup: (groupId: string, subgroupId: string) => void;
  onToggleGroupOpen: (groupId: string) => void;
}) {
  return (
    <aside className="w-full shrink-0 lg:w-64 xl:w-72 lg:sticky lg:top-24 lg:self-start z-20">
      <div
        data-lenis-prevent="true"
        className="rounded-3xl border border-[#ECE5D6] bg-[#F4EFE6] p-4 sm:p-5 lg:p-6 shadow-xs lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto lg:overscroll-contain"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#D5C9B3 transparent",
        }}
      >
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6E7569]">
          <span className="text-xs">🌿</span>
          <span>Curated Menu</span>
        </div>

        <h2 className="mt-2 font-serif text-2xl font-normal text-[#1C241B] sm:text-3xl">
          Our Menu
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#6E7569]">
          Select a group and explore its sections below.
        </p>

        <nav className="mt-6 space-y-3">
          {menuState.groups.map((group) => {
            const isGroupActive = activeGroupId === group.id;
            const isExpanded = !!openGroupIds[group.id];
            const subsForThisGroup = menuState.subgroups.filter((s) => s.groupId === group.id);
            const totalGroupDishes = menuState.items.filter((i) => i.groupId === group.id).length;

            return (
              <div
                key={group.id}
                className="rounded-2xl border border-[#ECE5D6] bg-white/60 p-1.5 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectGroup(group.id);
                    onToggleGroupOpen(group.id);
                  }}
                  className={`group flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                    isGroupActive
                      ? "bg-[#1C241B] text-white shadow-sm"
                      : "text-[#2C3529] hover:bg-white hover:text-[#1C241B]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-sm">
                      {group.id === "food" ? "🍽️" : group.id === "beverages" ? "🍸" : "✨"}
                    </span>
                    <span className="tracking-wide uppercase text-[11px] font-bold">
                      {group.name}
                    </span>
                  </span>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                        isGroupActive
                          ? "bg-white/20 text-white"
                          : "bg-[#FAF7F0] text-[#7A8374]"
                      }`}
                    >
                      {totalGroupDishes}
                    </span>
                    <span
                      className={`text-[9px] transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      ▼
                    </span>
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
                        <span className="text-[10px] font-mono opacity-80">
                          {totalGroupDishes}
                        </span>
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
                              isSubActive
                                ? "bg-[#6d7835] font-semibold text-white shadow-xs"
                                : "text-[#5A6355] hover:bg-white/80 hover:text-[#1C241B]"
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate">
                              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                              <span className="truncate">{sub.name}</span>
                            </span>
                            <span className="text-[10px] font-mono opacity-80 shrink-0 ml-1">
                              {subCount}
                            </span>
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

        <div className="mt-8 flex items-center justify-between border-t border-[#EAE3D4] pt-4">
          <span className="font-script text-xl text-[#7A8A76]">
            Seasonal organic produce
          </span>
          <span className="text-sm text-[#8A9A86]">🍃</span>
        </div>
      </div>
    </aside>
  );
}
