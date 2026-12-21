"use client";

import Image from "next/image";
import Link from "next/link";

export function AdminHeaderAndKpis({
  firestoreStatus,
  isLoading,
  totalDishes,
  totalGroups,
  totalSubgroups,
  avgPrice,
  currentTab,
  onSetTab,
  onAddDish,
  onSyncRms,
  onRefreshFirebase,
}: {
  firestoreStatus: { connected: boolean; projectId: string };
  isLoading: boolean;
  totalDishes: number;
  totalGroups: number;
  totalSubgroups: number;
  avgPrice: number;
  currentTab: "dishes" | "structure";
  onSetTab: (t: "dishes" | "structure") => void;
  onAddDish: () => void;
  onSyncRms: () => void;
  onRefreshFirebase: () => void;
}) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#ECE5D6] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/images/logo-gold.png" alt="Gibran & Co." width={34} height={34} className="h-8 w-8 object-contain" />
              <div>
                <span className="font-serif text-lg font-medium tracking-wide text-[#1C241B] block leading-none">
                  GIBRAN &amp; CO.
                </span>
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A7B4F]">
                  Curatorial Administration
                </span>
              </div>
            </Link>

            <span className="hidden sm:inline-block h-4 w-px bg-[#ECE5D6]" />

            <div
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono transition-colors ${
                firestoreStatus.connected
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${firestoreStatus.connected ? "bg-emerald-500 animate-pulse" : "bg-amber-500"}`} />
              <span>{firestoreStatus.connected ? `Firestore: ${firestoreStatus.projectId}` : "Firestore Local Cache"}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/menu"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#D5C9B3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5A6355] transition-colors hover:border-[#1C241B] hover:text-[#1C241B]"
            >
              <span>Public Live Menu</span>
              <span className="text-[10px]">↗</span>
            </Link>

            <button
              type="button"
              onClick={onAddDish}
              className="inline-flex items-center gap-2 rounded-full bg-[#1C241B] px-4 py-2 sm:px-5 sm:py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#2F3A2C] hover:scale-[1.02]"
            >
              <span className="text-sm font-bold leading-none">+</span>
              <span>Add Dish</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8 space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 text-lg">🔗</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-sans text-xs font-bold uppercase tracking-wider text-emerald-900">
                  RMS Live Menu Integration Active
                </span>
                <span className="inline-flex items-center rounded-full bg-emerald-200/80 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                  Auto-Sync
                </span>
              </div>
              <p className="mt-1 text-xs text-emerald-700 leading-relaxed">
                Dishes and categories are managed directly in your Restaurant Management System (RMS). Any changes in RMS automatically flow into the website and table orders without manual re-entry.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onSyncRms}
            disabled={isLoading}
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-emerald-900 active:scale-95 transition-all"
          >
            <span>{isLoading ? "Syncing..." : "Sync RMS Menu Now"}</span>
            <span className="text-xs">↻</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          <div className="rounded-2xl border border-[#ECE5D6] bg-white p-4 sm:p-5 shadow-xs transition-all hover:border-[#D5C9B3] hover:shadow-sm">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E7868] block">Total Live Dishes</span>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#1C241B] tabular-nums">{totalDishes}</span>
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-sans font-medium text-emerald-700 border border-emerald-200/60">Active</span>
            </div>
          </div>
          <div className="rounded-2xl border border-[#ECE5D6] bg-white p-4 sm:p-5 shadow-xs transition-all hover:border-[#D5C9B3] hover:shadow-sm">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E7868] block">Menu Groups</span>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#1C241B] tabular-nums">{totalGroups}</span>
              <span className="font-sans text-xs text-[#7A8374]">e.g. Food, Beverage</span>
            </div>
          </div>
          <div className="rounded-2xl border border-[#ECE5D6] bg-white p-4 sm:p-5 shadow-xs transition-all hover:border-[#D5C9B3] hover:shadow-sm">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E7868] block">Subgroups</span>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#1C241B] tabular-nums">{totalSubgroups}</span>
              <span className="inline-flex items-center rounded-full bg-[#FAF5EE] px-2 py-0.5 text-[11px] font-sans font-medium text-[#9E7B4F] border border-[#E8DEC9]">Sections</span>
            </div>
          </div>
          <div className="rounded-2xl border border-[#ECE5D6] bg-white p-4 sm:p-5 shadow-xs transition-all hover:border-[#D5C9B3] hover:shadow-sm">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E7868] block">Average Dish Price</span>
            <div className="mt-2.5 flex items-baseline gap-1.5">
              <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#9E7B4F]">AED</span>
              <span className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#1C241B] tabular-nums">{avgPrice}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ECE5D6] pb-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSetTab("dishes")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                currentTab === "dishes" ? "bg-[#1C241B] text-white shadow-md" : "bg-white border border-[#D5C9B3] text-[#5A6355] hover:text-[#1C241B]"
              }`}
            >
              🍽️ Dishes ({totalDishes})
            </button>
            <button
              type="button"
              onClick={() => onSetTab("structure")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                currentTab === "structure" ? "bg-[#1C241B] text-white shadow-md" : "bg-white border border-[#D5C9B3] text-[#5A6355] hover:text-[#1C241B]"
              }`}
            >
              📁 Groups &amp; Subgroups ({totalGroups} Groups • {totalSubgroups} Subgroups)
            </button>
          </div>
          <button
            type="button"
            onClick={onRefreshFirebase}
            disabled={isLoading}
            title="Refresh from Firebase"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D5C9B3] bg-white px-3 py-1.5 text-xs text-[#5A6355] hover:bg-[#FAF7F0] transition-colors self-start sm:self-auto"
          >
            <span>🔄</span>
            <span>Sync Firestore</span>
          </button>
        </div>
      </div>
    </>
  );
}
