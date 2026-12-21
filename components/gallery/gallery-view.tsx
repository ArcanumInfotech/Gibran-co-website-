"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems, GalleryItem } from "@/lib/gallery-data";

const categories = [
  { id: "all", label: "All" },
  { id: "mezza", label: "Mezza & Bakery" },
  { id: "salads", label: "Salads & Breakfast" },
  { id: "grills", label: "Grills & Platters" },
  { id: "wraps", label: "Wraps & Burgers" },
  { id: "desserts", label: "Desserts & Sweets" },
] as const;

const ITEMS_PER_PAGE = 9;

export function GalleryView() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const gridTopRef = useRef<HTMLElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    const nextPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(nextPage);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const selectedIndex = selectedItem
    ? filteredItems.findIndex((it) => it.id === selectedItem.id)
    : -1;

  const handlePrev = useCallback(() => {
    if (selectedIndex === -1) return;
    const prev = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[prev]);
  }, [selectedIndex, filteredItems]);

  const handleNext = useCallback(() => {
    if (selectedIndex === -1) return;
    const next = (selectedIndex + 1) % filteredItems.length;
    setSelectedItem(filteredItems[next]);
  }, [selectedIndex, filteredItems]);

  const handleClose = useCallback(() => {
    setSelectedItem(null);
  }, []);

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedItem, handleClose, handlePrev, handleNext]);

  return (
    <div className="relative min-h-screen w-full bg-[#FAF7F0] text-[#1C241B]">
      {/* 1. ULTRA-MINIMAL HEADER */}
      <header className="mx-auto max-w-4xl px-4 pt-6 pb-6 text-center sm:px-6 sm:pt-8 sm:pb-8">
        <h1 className="font-serif text-3xl font-light tracking-wide text-[#1C241B] sm:text-4xl md:text-5xl">
          Gallery
        </h1>

        {/* Category filter buttons */}
        <nav
          className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          aria-label="Gallery category filters"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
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
                <span className="relative z-10 whitespace-nowrap">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* 2. AIRY, BORDERLESS PHOTOGRAPHY GRID */}
      <section
        ref={gridTopRef}
        aria-label="Gallery collection"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-8 sm:pb-28"
      >
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 sm:gap-8 lg:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {paginatedItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer"
              >
                {/* Pure photography / motion frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#EAE6DF]">
                  <Image
                    src={item.src}
                    alt={item.headline}
                    fill
                    priority={idx < 3}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15" />

                  {/* Video Indicator: duration badge & centered play button */}
                  {item.isVideo && (
                    <>
                      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                        <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                        <span>{item.duration || "0:10"}</span>
                      </div>

                      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1C241B]/60 text-white backdrop-blur-md border border-white/30 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1C241B]/85">
                          <svg viewBox="0 0 24 24" className="h-5 w-5 ml-0.5 fill-current">
                            <polygon points="6 4 20 12 6 20 6 4" />
                          </svg>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Subtle, single-line caption */}
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <h2 className="font-serif text-sm font-light text-[#1C241B]/90 transition-colors group-hover:text-[#1C241B]">
                    {item.headline}
                  </h2>
                  {item.isVideo && (
                    <span className="shrink-0 text-[10px] font-mono uppercase tracking-widest text-[#9A7B4F]">
                      Film
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Gallery pagination"
            className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#ECE7DC] pt-8 sm:flex-row"
          >
            <p className="text-xs text-[#6E7569]">
              Showing <span className="font-medium text-[#1C241B]">{startIndex + 1}</span>–
              <span className="font-medium text-[#1C241B]">
                {Math.min(startIndex + ITEMS_PER_PAGE, filteredItems.length)}
              </span>{" "}
              of <span className="font-medium text-[#1C241B]">{filteredItems.length}</span>
            </p>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(safePage - 1)}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1 rounded-full border border-[#ECE7DC] bg-white/85 px-3.5 py-2 text-xs font-medium text-[#1C241B] transition-colors hover:border-[#6d7835]/50 hover:text-[#6d7835] disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.75}>
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                <span>Prev</span>
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => {
                const isCurrent = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium transition-all cursor-pointer ${
                      isCurrent
                        ? "bg-[#6d7835] text-white shadow-sm shadow-[#6d7835]/30"
                        : "border border-[#ECE7DC] bg-white/85 text-[#1C241B] hover:border-[#6d7835]/50 hover:text-[#6d7835]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handlePageChange(safePage + 1)}
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1 rounded-full border border-[#ECE7DC] bg-white/85 px-3.5 py-2 text-xs font-medium text-[#1C241B] transition-colors hover:border-[#6d7835]/50 hover:text-[#6d7835] disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
              >
                <span>Next</span>
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.75}>
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </nav>
        )}
      </section>

      {/* 3. PURE FULLSCREEN LIGHTBOX (DISTRACTION-FREE) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 backdrop-blur-sm sm:p-8"
            onClick={handleClose}
          >
            {/* Minimal Header: Counter & Close */}
            <div
              className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-4 py-4 text-white/70 sm:px-6 sm:py-5"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-mono text-xs tracking-widest text-[#C5A880]">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredItems.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 sm:bg-transparent text-white/70 transition-colors hover:bg-white/20 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Left Nav Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 sm:h-auto sm:w-auto items-center justify-center rounded-full bg-black/40 sm:bg-transparent p-2 text-white/80 transition-colors hover:bg-black/60 hover:text-white sm:left-6"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Right Nav Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 sm:h-auto sm:w-auto items-center justify-center rounded-full bg-black/40 sm:bg-transparent p-2 text-white/80 transition-colors hover:bg-black/60 hover:text-white sm:right-6"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            {/* Lightbox Media & Clean Title (supports swipe left/right on mobile) */}
            <motion.div
              key={selectedItem.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50 || info.velocity.x < -400) {
                  handleNext();
                } else if (info.offset.x > 50 || info.velocity.x > 400) {
                  handlePrev();
                }
              }}
              onTouchStart={(e) => {
                const t = e.touches[0];
                if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
              }}
              onTouchEnd={(e) => {
                const start = touchStartRef.current;
                const t = e.changedTouches[0];
                touchStartRef.current = null;
                if (!start || !t) return;
                const dx = t.clientX - start.x;
                const dy = t.clientY - start.y;
                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
                  if (dx < 0) handleNext();
                  else handlePrev();
                }
              }}
              className="relative flex max-h-[85vh] max-w-[92vw] sm:max-w-4xl flex-col items-center justify-center px-2 touch-pan-y select-none"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.isVideo && selectedItem.videoSrc ? (
                <div className="relative max-h-[68vh] sm:max-h-[75vh] w-auto max-w-full overflow-hidden rounded-lg shadow-2xl bg-black">
                  <video
                    key={selectedItem.videoSrc}
                    src={selectedItem.videoSrc}
                    poster={selectedItem.src}
                    controls
                    autoPlay
                    playsInline
                    loop
                    className="max-h-[68vh] sm:max-h-[75vh] w-auto max-w-full rounded-lg object-contain bg-black"
                  />
                </div>
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={selectedItem.src}
                  alt={selectedItem.headline}
                  draggable={false}
                  className="max-h-[68vh] sm:max-h-[75vh] w-auto max-w-full rounded object-contain shadow-2xl pointer-events-none"
                />
              )}

              <div className="mt-3 sm:mt-4 text-center max-w-xl">
                <p className="font-serif text-sm sm:text-base font-light text-white/95">
                  {selectedItem.headline}
                </p>
                {selectedItem.desc && (
                  <p className="mt-1 text-xs text-white/60 font-light leading-relaxed hidden sm:block">
                    {selectedItem.desc}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
