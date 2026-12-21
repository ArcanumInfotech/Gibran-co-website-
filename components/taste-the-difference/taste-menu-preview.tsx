"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import { EASE_EDITORIAL } from "@/components/motion-primitives";
import { ArrowRightIcon } from "@/components/icons";
import type { TastePreviewCategory, TastePreviewItem } from "./use-taste-menu";

export function TasteMenuPreview({
  dynamicCategories,
  activeIndex,
  category,
  reduced,
  onSelectCategory,
}: {
  dynamicCategories: TastePreviewCategory[];
  activeIndex: number;
  category: TastePreviewCategory;
  reduced: boolean;
  onSelectCategory: (idx: number) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeIndex]);

  const leftCol = useMemo(
    () => (category?.items ? category.items.filter((_, i) => i % 2 === 0) : []),
    [category]
  );
  const rightCol = useMemo(
    () => (category?.items ? category.items.filter((_, i) => i % 2 !== 0) : []),
    [category]
  );

  const renderDishItem = (item: TastePreviewItem, i: number) => (
    <motion.li
      key={(item.id || item.name) + "-" + i}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: Math.min(0.25, 0.04 + (i % 6) * 0.03),
        ease: EASE_EDITORIAL,
      }}
      className="group py-3.5 sm:py-4 transition-colors duration-200"
    >
      <div className="flex items-center justify-between gap-3">
        <Link
          href={`/menu?dish=${encodeURIComponent(item.name)}`}
          className="font-serif text-lg sm:text-xl font-normal text-oliveDark transition-colors duration-300 group-hover:text-warmGold min-w-0"
        >
          {item.name}
        </Link>
        <span className="h-[1px] flex-1 border-b border-dashed border-[#C5BCAD]/80 min-w-[14px]" />
        <span className="shrink-0 font-sans text-base sm:text-lg font-bold tabular-nums text-oliveDark">
          {item.price.startsWith("AED") ? item.price : `AED ${item.price}`}
        </span>
      </div>
      {item.note && (
        <p className="mt-1 text-xs sm:text-[13px] font-light leading-relaxed text-oliveMuted normal-case line-clamp-2">
          {item.note}
        </p>
      )}
    </motion.li>
  );

  return (
    <motion.div
      key="compact-menu-tabs"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
    >
      <div className="relative mx-auto max-w-5xl px-2">
        <div
          className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto sm:flex-wrap justify-start sm:justify-center py-2 px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden scroll-smooth"
          role="tablist"
          aria-label="Menu categories"
        >
          {dynamicCategories.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                onClick={() => onSelectCategory(i)}
                className={`relative shrink-0 rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-medium uppercase tracking-wider transition-colors duration-300 ${
                  isActive
                    ? "text-white shadow-sm"
                    : "border border-[#E4DECF] bg-white/80 text-oliveDark hover:border-oliveDark/40 hover:bg-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-tab-pill"
                    className="absolute inset-0 rounded-full bg-[#6d7835]"
                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-4xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={category.id}
            role="tabpanel"
            id={`panel-${category.id}`}
            aria-labelledby={`tab-${category.id}`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          >
            <motion.p
              initial={reduced ? undefined : { opacity: 0 }}
              animate={reduced ? undefined : { opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 text-center text-sm font-light italic text-oliveMuted"
            >
              {category.intro}
            </motion.p>

            <div className="relative rounded-2xl border border-[#E4DECF] bg-white/50 p-4 sm:p-7 shadow-[0_4px_24px_-10px_rgba(28,36,27,0.06)] backdrop-blur-sm">
              {category.items.length === 0 ? (
                <div className="py-12 text-center text-sm font-light italic text-oliveMuted">
                  No dishes currently listed in this category.
                </div>
              ) : (
                <>
                  <div
                    ref={scrollRef}
                    className="max-h-[460px] sm:max-h-[500px] overflow-y-auto pr-2 sm:pr-4 scroll-smooth [scrollbar-width:thin] scrollbar-thin scrollbar-thumb-oliveDark/20 hover:scrollbar-thumb-oliveDark/40 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-black/5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#6d7835]/40 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-[#6d7835]/70"
                  >
                    <ul className="divide-y divide-dashed divide-[#DCD5C6] lg:hidden">
                      {category.items.map((item, i) => renderDishItem(item, i))}
                    </ul>

                    <div className="hidden lg:grid lg:grid-cols-2 lg:gap-x-12">
                      <ul className="divide-y divide-dashed divide-[#DCD5C6]">
                        {leftCol.map((item, i) => renderDishItem(item, i * 2))}
                      </ul>
                      <ul className="divide-y divide-dashed divide-[#DCD5C6]">
                        {rightCol.map((item, i) => renderDishItem(item, i * 2 + 1))}
                      </ul>
                    </div>
                  </div>

                  {category.items.length > 6 && (
                    <div className="mt-4 flex items-center justify-between border-t border-[#E8E2D5] pt-3 text-[11px] font-medium text-oliveMuted/70">
                      <span>{category.items.length} dishes in this category</span>
                      <span className="italic">Scroll to explore all items ↓</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex justify-center">
          <Link
            href={`/menu?category=${encodeURIComponent(category.id || category.label)}`}
            id="view-particular-group-bottom-button"
            className="btn-ink group text-xs shadow-md transition-all duration-300"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={category.id}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.2 }}
                className="inline-block"
              >
                View {category.label}
              </motion.span>
            </AnimatePresence>
            <ArrowRightIcon className="ml-1.5 h-3.5 w-3.5 transition-transform duration-500 ease-editorial group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
