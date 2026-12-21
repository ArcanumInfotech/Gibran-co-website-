"use client";

import Image from "next/image";
import type { DietaryTag, MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";

export function DishLivePreview({
  image,
  name,
  description,
  price,
  badge,
  selectedDietary,
  groupId,
  subgroupId,
  groups,
  subgroups,
}: {
  image: string;
  name: string;
  description: string;
  price: number | "";
  badge: string;
  selectedDietary: DietaryTag[];
  groupId: string;
  subgroupId: string;
  groups: MenuGroup[];
  subgroups: MenuSubgroup[];
}) {
  return (
    <div className="lg:col-span-5 flex flex-col items-center">
      <div className="sticky top-0 w-full space-y-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#9A7B4F] block text-center">
          Live Public Menu Card Preview
        </span>

        <div className="rounded-2xl border border-[#ECE5D6] bg-white p-3.5 shadow-xl">
          <div className="relative mb-3 h-44 w-full overflow-hidden rounded-xl bg-[#F2EDE2]">
            {image ? (
              <Image
                src={image}
                alt={name || "Dish Preview"}
                fill
                unoptimized
                sizes="300px"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-xs text-[#8A9A86]">
                No image selected
              </div>
            )}

            {badge && (
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold tracking-wider text-[#1C241B] uppercase shadow-xs backdrop-blur-sm">
                {badge}
              </span>
            )}

            <span className="absolute right-3 bottom-3 rounded-full bg-[#162115]/80 px-2 py-0.5 text-[9px] font-mono text-white backdrop-blur-xs">
              {subgroups.find((s) => s.id === subgroupId)?.name || "Subgroup"}
            </span>
          </div>

          <div className="min-h-[64px]">
            <h3 className="font-serif text-base font-semibold leading-snug text-[#1C241B]">
              {name || "Your Dish Title"}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6E7569]">
              {description || "Dish description and notes will appear here as you type..."}
            </p>
          </div>

          {selectedDietary.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {selectedDietary.map((d) => (
                <span
                  key={d}
                  className="rounded-full bg-[#FAF7F0] border border-[#ECE5D6] px-2 py-0.5 text-[9px] font-medium text-[#586255]"
                >
                  {d}
                </span>
              ))}
            </div>
          )}

          <div className="mt-3 flex items-center justify-between border-t border-[#F2ECE0] pt-3">
            <span className="font-sans text-base font-bold tabular-nums text-[#1C241B]">
              AED {price !== "" ? price : "—"}
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6d7835] text-white text-xs font-bold shadow-xs">
              +
            </div>
          </div>
        </div>

        <div className="text-center space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A8374] block">
            Assigned Group:{" "}
            <strong className="text-[#1C241B]">
              {groups.find((g) => g.id === groupId)?.name || "—"}
            </strong>
          </span>
          <p className="text-[11px] text-[#7A8374] italic">
            Card updates dynamically in real time
          </p>
        </div>
      </div>
    </div>
  );
}
