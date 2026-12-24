"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface MenuSelectOption {
  id: string;
  label: string;
  count: number;
}

export function MenuSectionSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: MenuSelectOption[];
  onChange: (id: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selected = options.find((o) => o.id === value) || options[0];

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#4A5446] mb-1.5">
        {label}
      </label>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer shadow-xs ${
          isOpen
            ? "border-[#6d7835] bg-white ring-2 ring-[#6d7835]/15 text-[#1C241B]"
            : "border-[#D5C9B3] bg-[#FAF7F0] text-[#1C241B] hover:border-[#9A7B4F] hover:bg-white"
        }`}
      >
        <span className="truncate">{selected ? selected.label : "Select..."}</span>
        <span className="flex items-center gap-2 shrink-0">
          {selected && (
            <span className="rounded-full bg-[#EBE5D8] px-2 py-0.5 text-[10px] font-mono text-[#5A6355]">
              {selected.count} {selected.count === 1 ? "dish" : "dishes"}
            </span>
          )}
          <span
            className={`text-[9px] text-[#7A8374] transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#6d7835]" : ""
            }`}
          >
            ▼
          </span>
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 z-40 mt-2 max-h-72 overflow-y-auto overscroll-contain rounded-2xl border border-[#ECE5D6] bg-white/98 p-1.5 shadow-xl backdrop-blur-md"
            style={{ scrollbarWidth: "thin", scrollbarColor: "#D5C9B3 transparent" }}
          >
            {options.map((opt) => {
              const isSelected = opt.id === value;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onChange(opt.id);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? "bg-[#6d7835] text-white font-semibold shadow-xs"
                      : "text-[#2C3529] hover:bg-[#FAF7F0] font-medium"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span
                      className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                        isSelected ? "bg-white" : "bg-[#C5A880]/60"
                      }`}
                    />
                    <span className="truncate">{opt.label}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-mono shrink-0 ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[#FAF7F0] text-[#7A8374]"
                    }`}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
