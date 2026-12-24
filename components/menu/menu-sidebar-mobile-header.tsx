"use client";

import type { MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";

export function MenuSidebarMobileHeader({
  activeGroup,
  activeSubgroup,
  isMobileSidebarExpanded,
  setIsMobileSidebarExpanded,
}: {
  activeGroup: MenuGroup;
  activeSubgroup: MenuSubgroup | null;
  isMobileSidebarExpanded: boolean;
  setIsMobileSidebarExpanded: (fn: (prev: boolean) => boolean) => void;
}) {
  const showSubgroup =
    activeSubgroup &&
    !activeGroup.name.toLowerCase().includes(activeSubgroup.name.toLowerCase());

  return (
    <div className="flex items-center justify-between gap-3 lg:hidden">
      <button
        type="button"
        onClick={() => setIsMobileSidebarExpanded((prev) => !prev)}
        className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
        aria-expanded={isMobileSidebarExpanded}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm shadow-xs border border-[#ECE5D6]">
          🌿
        </span>
        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6E7569] block">
            Menu Categories
          </span>
          <span className="font-serif text-sm font-semibold text-[#1C241B] truncate flex items-center gap-1.5">
            <span className="truncate">{activeGroup.name}</span>
            {showSubgroup && (
              <>
                <span className="text-[#9A7B4F] shrink-0">•</span>
                <span className="font-sans text-xs font-normal text-[#5A6355] truncate">
                  {activeSubgroup.name}
                </span>
              </>
            )}
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={() => setIsMobileSidebarExpanded((prev) => !prev)}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#D5C9B3] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#1C241B] shadow-xs active:bg-[#FAF7F0] transition-colors shrink-0"
      >
        <span>{isMobileSidebarExpanded ? "Hide" : "Categories"}</span>
        <span className={`text-[9px] text-[#6d7835] transition-transform duration-300 ${isMobileSidebarExpanded ? "rotate-180" : "rotate-0"}`}>
          ▼
        </span>
      </button>
    </div>
  );
}
