"use client";

import Link from "next/link";
import type { GalleryItem } from "@/lib/gallery-data";
import { CloseIcon } from "@/components/icons";
import { Magnetic } from "@/components/motion-primitives";

export function LightboxSidebar({
  currentItem,
  copied,
  onClose,
  onCopyLink,
}: {
  currentItem: GalleryItem;
  copied: boolean;
  onClose: () => void;
  onCopyLink: () => void;
}) {
  return (
    <div className="flex flex-col justify-between overflow-y-auto border-t border-outline-variant/30 bg-surface-container-low p-6 md:w-5/12 md:border-l md:border-t-0 md:p-8">
      <div>
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">
            {currentItem.categoryLabel || "Archive Record"}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-primary shadow-sm transition-colors hover:bg-surface-container"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <h3 className="mb-3 font-serif text-2xl font-normal leading-snug text-primary">
          {currentItem.headline}
        </h3>

        <div className="mb-4 h-0.5 w-10 bg-secondary" />

        <p className="mb-6 text-xs font-light leading-relaxed text-on-surface-variant sm:text-sm">
          {currentItem.desc}
        </p>

        <div className="space-y-2.5 rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-4 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase text-on-surface-variant">
              Location
            </span>
            <span className="font-medium text-primary">
              {currentItem.location || "Lulu Island, Abu Dhabi"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase text-on-surface-variant">
              Ambiance
            </span>
            <span className="font-medium text-primary">
              {currentItem.meta || "Natural Light • Flagship"}
            </span>
          </div>

          {currentItem.specs && (
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-on-surface-variant">
                Details
              </span>
              <span className="font-medium text-primary">{currentItem.specs}</span>
            </div>
          )}

          {currentItem.aperture && (
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-on-surface-variant">
                Capture
              </span>
              <span className="font-mono text-[11px] text-secondary">
                {currentItem.aperture}
              </span>
            </div>
          )}

          {currentItem.price && (
            <div className="flex items-center justify-between border-t border-surface-container pt-2">
              <span className="text-[10px] font-bold uppercase text-on-surface-variant">
                Price
              </span>
              <span className="font-sans text-sm font-bold tabular-nums text-secondary">
                {currentItem.price}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-outline-variant/30 pt-6">
        <Magnetic strength={0.2} className="flex-1">
          <Link
            href="/reservation"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center rounded-full bg-primary py-3 text-center text-xs font-bold uppercase tracking-wider text-surface shadow transition-all duration-300 ease-editorial hover:bg-primary/90 hover:scale-[1.02]"
          >
            Reserve This Experience
          </Link>
        </Magnetic>

        <div className="relative">
          <button
            type="button"
            onClick={onCopyLink}
            aria-label="Share archive link"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-primary shadow-sm transition-colors hover:bg-secondary-container"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>
          {copied && (
            <span className="absolute -top-8 right-0 rounded bg-primary px-2 py-0.5 text-[10px] text-surface whitespace-nowrap shadow">
              Link copied!
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
