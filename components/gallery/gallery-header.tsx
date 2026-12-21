"use client";

import { motion } from "framer-motion";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "mezza", label: "Mezza & Bakery" },
  { id: "salads", label: "Salads & Breakfast" },
  { id: "grills", label: "Grills & Platters" },
  { id: "wraps", label: "Wraps & Burgers" },
  { id: "desserts", label: "Desserts & Sweets" },
] as const;

export function GalleryHeader({
  activeCategory,
  onCategoryChange,
}: {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}) {
  return (
    <header className="mx-auto max-w-4xl px-4 pt-6 pb-6 text-center sm:px-6 sm:pt-8 sm:pb-8">
      <h1 className="font-serif text-3xl font-light tracking-wide text-[#1C241B] sm:text-4xl md:text-5xl">
        Gallery
      </h1>

      <nav
        className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        aria-label="Gallery category filters"
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-medium uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                isActive
                  ? "text-white shadow-md shadow-[#6d7835]/25"
                  : "border border-[#ECE7DC] bg-white/85 text-[#1C241B] hover:border-[#6d7835]/40 hover:bg-white hover:text-[#6d7835] hover:shadow-xs"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="galleryFilterPill"
                  className="absolute inset-0 rounded-full bg-[#6d7835]"
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                />
              )}
              <span className="relative z-10 whitespace-nowrap">{cat.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
