"use client";

export function GalleryPagination({
  safePage,
  totalPages,
  startIndex,
  itemsPerPage,
  totalItems,
  onPageChange,
}: {
  safePage: number;
  totalPages: number;
  startIndex: number;
  itemsPerPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Gallery pagination"
      className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#ECE7DC] pt-8 sm:flex-row"
    >
      <p className="text-xs text-[#6E7569]">
        Showing <span className="font-medium text-[#1C241B]">{startIndex + 1}</span>–
        <span className="font-medium text-[#1C241B]">
          {Math.min(startIndex + itemsPerPage, totalItems)}
        </span>{" "}
        of <span className="font-medium text-[#1C241B]">{totalItems}</span>
      </p>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => onPageChange(safePage - 1)}
          disabled={safePage === 1}
          className="inline-flex items-center gap-1 rounded-full border border-[#ECE7DC] bg-white/85 px-3.5 py-2 text-xs font-medium text-[#1C241B] transition-colors hover:border-[#6d7835]/50 hover:text-[#6d7835] disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
          >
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
              onClick={() => onPageChange(pageNum)}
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
          onClick={() => onPageChange(safePage + 1)}
          disabled={safePage === totalPages}
          className="inline-flex items-center gap-1 rounded-full border border-[#ECE7DC] bg-white/85 px-3.5 py-2 text-xs font-medium text-[#1C241B] transition-colors hover:border-[#6d7835]/50 hover:text-[#6d7835] disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
        >
          <span>Next</span>
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
