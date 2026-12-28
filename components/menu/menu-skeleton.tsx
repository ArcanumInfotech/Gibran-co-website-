export function MenuSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="mb-4 h-4 w-32 rounded-full bg-[#ECE5D6]" />

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-8 xl:gap-10">
        {/* Desktop Sidebar Skeleton */}
        <aside className="hidden lg:block w-full shrink-0 lg:w-[280px] xl:w-[300px]">
          <div className="rounded-[1.75rem] border border-[#ECE5D6] bg-[#F4EFE6] p-6 space-y-5">
            <div className="space-y-2">
              <div className="h-3 w-28 rounded-full bg-[#DFD6C5]" />
              <div className="h-8 w-40 rounded-lg bg-[#DFD6C5]" />
              <div className="h-3 w-full rounded-full bg-[#E6DFD1]" />
            </div>
            <div className="space-y-3 pt-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-11 rounded-2xl border border-[#ECE5D6] bg-white/70 px-3 flex items-center justify-between"
                >
                  <div className="h-3 w-28 rounded-full bg-[#E6DFD1]" />
                  <div className="h-4 w-6 rounded-full bg-[#ECE5D6]" />
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content Skeleton */}
        <div className="min-w-0 flex-1 space-y-6">
          {/* Banner Skeleton */}
          <div className="min-h-[220px] sm:min-h-[240px] rounded-[1.75rem] bg-[#222B21] p-6 sm:p-9 flex flex-col justify-center space-y-3">
            <div className="h-5 w-24 rounded-full bg-white/15" />
            <div className="h-3 w-36 rounded-full bg-white/15" />
            <div className="h-9 w-56 rounded-lg bg-white/20" />
            <div className="h-4 w-72 max-w-full rounded-full bg-white/10" />
          </div>

          {/* Mobile Categories Bar Skeleton */}
          <div className="lg:hidden -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 bg-[#F4EFE6] border-y border-[#ECE5D6] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-white" />
              <div className="space-y-1.5">
                <div className="h-2.5 w-24 rounded-full bg-[#DFD6C5]" />
                <div className="h-3.5 w-32 rounded-full bg-[#DFD6C5]" />
              </div>
            </div>
            <div className="h-7 w-24 rounded-full bg-white" />
          </div>

          {/* Desktop Filter Box Skeleton */}
          <div className="hidden lg:block rounded-2xl border border-[#ECE5D6] bg-white p-4 space-y-3">
            <div className="flex justify-between">
              <div className="h-3 w-32 rounded-full bg-[#ECE5D6]" />
              <div className="h-3 w-24 rounded-full bg-[#ECE5D6]" />
            </div>
            <div className="h-10 w-full rounded-xl bg-[#FAF7F0] border border-[#ECE5D6]" />
          </div>

          {/* Dish Grid Skeleton */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#ECE5D6] bg-white p-4 space-y-3"
              >
                <div className="aspect-[4/3] w-full rounded-xl bg-[#F4EFE6]" />
                <div className="flex justify-between items-center gap-2">
                  <div className="h-5 w-36 rounded-md bg-[#ECE5D6]" />
                  <div className="h-4 w-14 rounded-md bg-[#F4EFE6]" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-3 w-full rounded-full bg-[#F4EFE6]" />
                  <div className="h-3 w-3/4 rounded-full bg-[#F4EFE6]" />
                </div>
                <div className="pt-3 border-t border-[#F2ECE0] flex items-center justify-between">
                  <div className="h-5 w-20 rounded-md bg-[#ECE5D6]" />
                  <div className="h-7 w-7 rounded-full bg-[#ECE5D6]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
