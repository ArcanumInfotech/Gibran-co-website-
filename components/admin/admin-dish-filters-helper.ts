import type { DietaryTag, MenuItem } from "@/lib/full-menu-data";

export function filterAdminDishes({
  items,
  activeGroupFilter,
  activeSubgroupFilter,
  activeDietaryFilter,
  searchQuery,
}: {
  items: MenuItem[];
  activeGroupFilter: string;
  activeSubgroupFilter: string;
  activeDietaryFilter: string;
  searchQuery: string;
}) {
  return items.filter((dish) => {
    if (activeGroupFilter !== "all" && dish.groupId !== activeGroupFilter) return false;
    if (activeSubgroupFilter !== "all" && dish.subgroupId !== activeSubgroupFilter) return false;
    if (activeDietaryFilter !== "all" && !dish.dietary?.includes(activeDietaryFilter as DietaryTag)) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const hit =
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.ingredients?.some((ing) => ing.toLowerCase().includes(q)) ||
        dish.badge?.toLowerCase().includes(q) ||
        dish.groupName?.toLowerCase().includes(q) ||
        dish.subgroupName?.toLowerCase().includes(q);
      if (!hit) return false;
    }
    return true;
  });
}
