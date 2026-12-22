"use client";

export function DishPlaceholder({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4EFE6] via-[#EFE9DC] to-[#E6DEC9] text-[#6d7835] select-none ${className}`}
    >
      <div
        className={`flex items-center justify-center rounded-full border border-[#D5C9B3]/80 bg-white/70 shadow-xs ${
          compact ? "h-8 w-8" : "h-16 w-16"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={compact ? "h-4 w-4" : "h-8 w-8"}
          aria-hidden="true"
        >
          {/* Burger top bun */}
          <path d="M4 10c0-3.5 3.6-6 8-6s8 2.5 8 6H4z" />
          {/* Lettuce / filling wave */}
          <path d="M3.5 13c1.2-.8 2.3.8 3.5 0s2.3.8 3.5 0 2.3.8 3.5 0 2.3.8 3.5 0 2.3.8 3 0" />
          {/* Patty */}
          <rect x="3.5" y="15" width="17" height="2.2" rx="1.1" />
          {/* Bottom bun */}
          <path d="M4.5 19.5h15a1.5 1.5 0 0 0 1.5-1.5v-.5H3v.5a1.5 1.5 0 0 0 1.5 1.5z" />
        </svg>
      </div>
      {!compact && (
        <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8A8273]">
          Gibran &amp; Co.
        </span>
      )}
    </div>
  );
}
