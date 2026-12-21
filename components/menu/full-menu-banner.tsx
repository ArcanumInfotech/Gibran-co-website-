"use client";

import Image from "next/image";
import type { MenuDataState } from "@/lib/firebase-menu";
import type { DietaryTag, MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";

const DIETARY_FILTERS: DietaryTag[] = [
  "All",
  "Vegetarian",
  "Non-Vegetarian",
  "Halal",
  "Spicy",
  "Chef's Selection",
];

export function FullMenuBannerAndFilters({
  menuState,
  activeGroup,
  activeGroupId,
  activeSubgroup,
  activeSubgroupId,
  activeSubgroups,
  activeDietary,
  filteredCount,
  bannerImage,
  isPlayingBannerVideo,
  onToggleBannerVideo,
  onChangeGroup,
  onChangeSubgroup,
  onChangeDietary,
}: {
  menuState: MenuDataState;
  activeGroup: MenuGroup;
  activeGroupId: string;
  activeSubgroup: MenuSubgroup | null;
  activeSubgroupId: string;
  activeSubgroups: MenuSubgroup[];
  activeDietary: DietaryTag;
  filteredCount: number;
  bannerImage: string;
  isPlayingBannerVideo: boolean;
  onToggleBannerVideo: () => void;
  onChangeGroup: (groupId: string) => void;
  onChangeSubgroup: (subgroupId: string) => void;
  onChangeDietary: (tag: DietaryTag) => void;
}) {
  return (
    <>
      <div className="relative min-h-[220px] overflow-hidden rounded-3xl border border-[#ECE5D6]/30 bg-[#161D15] text-white shadow-md sm:min-h-[240px]">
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
              className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#161D15] via-[#161D15]/80 to-transparent sm:w-2/3" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161D15] via-transparent to-transparent h-20 bottom-0 top-auto sm:hidden" />
        </div>

        <button
          type="button"
          onClick={onToggleBannerVideo}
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
        </button>

        <div className="relative z-10 flex h-full flex-col justify-center p-6 sm:max-w-md sm:p-8">
          <span className="inline-block self-start rounded-full border border-white/20 bg-black/40 px-3 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
            {activeGroup.name}
          </span>
          <span className="mt-4 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A880]">
            {activeSubgroup ? `${activeGroup.name} • ${activeSubgroup.name}` : "CURATED COLLECTION"}
          </span>
          <h1 className="mt-1 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl">
            {activeSubgroup?.name || activeGroup.name}
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
            {activeSubgroup?.description ||
              activeGroup.description ||
              "A refined dining experience curated for every palate."}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#ECE5D6] bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#9A7B4F]">
            Select Menu Section:
          </span>
          <span className="text-xs text-[#7A8374]">
            Showing <strong className="text-[#1C241B]">{filteredCount}</strong>{" "}
            {filteredCount === 1 ? "dish" : "dishes"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5446] mb-1">
              1. Menu Group:
            </label>
            <div className="relative">
              <select
                value={activeGroupId}
                onChange={(e) => onChangeGroup(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#D5C9B3] bg-[#FAF7F0] px-3.5 py-2 text-xs font-semibold text-[#1C241B] focus:border-[#6d7835] focus:bg-white focus:outline-none pr-8 cursor-pointer shadow-xs transition-colors"
              >
                {menuState.groups.map((g) => {
                  const cnt = menuState.items.filter((i) => i.groupId === g.id).length;
                  return (
                    <option key={g.id} value={g.id}>
                      {g.name} ({cnt} dishes)
                    </option>
                  );
                })}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#7A8374]">
                ▼
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5446] mb-1">
              2. Subgroup:
            </label>
            <div className="relative">
              <select
                value={activeSubgroupId}
                onChange={(e) => onChangeSubgroup(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#D5C9B3] bg-[#FAF7F0] px-3.5 py-2 text-xs font-semibold text-[#1C241B] focus:border-[#6d7835] focus:bg-white focus:outline-none pr-8 cursor-pointer shadow-xs transition-colors"
              >
                <option value="all">
                  All Sections in {activeGroup.name} (
                  {menuState.items.filter((i) => i.groupId === activeGroupId).length} dishes)
                </option>
                {activeSubgroups.map((sub) => {
                  const cnt = menuState.items.filter((i) => i.subgroupId === sub.id).length;
                  return (
                    <option key={sub.id} value={sub.id}>
                      {sub.name} ({cnt} dishes)
                    </option>
                  );
                })}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#7A8374]">
                ▼
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {DIETARY_FILTERS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onChangeDietary(tag)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                activeDietary === tag
                  ? "bg-[#6d7835] text-white"
                  : "bg-[#EBE5D8] text-[#3A4337] hover:bg-[#E2DBCC]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {activeSubgroups.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => onChangeSubgroup(sub.id)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                activeSubgroupId === sub.id
                  ? "bg-[#1C241B] text-white"
                  : "bg-white border border-[#D5C9B3] text-[#5A6355] hover:border-[#1C241B]"
              }`}
            >
              {sub.name}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
