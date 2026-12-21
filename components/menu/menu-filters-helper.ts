import type { DietaryTag, MenuGroup, MenuItem, MenuSubgroup } from "@/lib/full-menu-data";

export function filterAndSortMenuDishes({
  items,
  activeGroup,
  activeSubgroupId,
  activeDietary,
}: {
  items: MenuItem[];
  activeGroup: MenuGroup;
  activeSubgroupId: string;
  activeDietary: DietaryTag;
}) {
  const filtered = items.filter((item) => {
    if (
      item.groupId &&
      activeGroup &&
      item.groupId !== activeGroup.id &&
      item.groupName?.toLowerCase() !== activeGroup.name.toLowerCase()
    ) {
      return false;
    }
    if (activeSubgroupId !== "all" && item.subgroupId && item.subgroupId !== activeSubgroupId) {
      return false;
    }
    if (activeDietary !== "All" && (!item.dietary || !item.dietary.includes(activeDietary))) {
      return false;
    }
    return true;
  });

  return filtered.sort((a, b) => {
    const orderA = a.dmOrder !== null && a.dmOrder !== undefined ? a.dmOrder : parseInt(a.id, 10) || 999;
    const orderB = b.dmOrder !== null && b.dmOrder !== undefined ? b.dmOrder : parseInt(b.id, 10) || 999;
    return orderA - orderB;
  });
}

export function resolveMenuBannerImage({
  activeSubgroup,
  activeSubgroupId,
  activeGroup,
}: {
  activeSubgroup: MenuSubgroup | null;
  activeSubgroupId: string;
  activeGroup: MenuGroup;
}) {
  const subLower = (activeSubgroup?.name || activeSubgroupId || "").toLowerCase();
  const grpLower = (activeGroup?.name || activeGroup?.id || "").toLowerCase();
  if (subLower.includes("burger") || subLower.includes("chicken") || grpLower.includes("food")) {
    return "/images/dish-chicken.jpg";
  }
  if (subLower.includes("dessert") || subLower.includes("chocolate") || grpLower.includes("dessert")) {
    return "/assets/gallery/baklava-ashta.jpg";
  }
  if (subLower.includes("drink") || subLower.includes("coffee") || grpLower.includes("beverage")) {
    return "/assets/gallery/principal-dining-hall.jpg";
  }
  return "/images/dish-risotto.jpg";
}

export function matchMenuCategoryParam(
  categoryParam: string,
  groups: MenuGroup[],
  subgroups: MenuSubgroup[]
): { groupId: string; subgroupId: string } | null {
  const clean = categoryParam.toLowerCase().trim();
  const matchedGroup = groups.find(
    (g) => g.id.toLowerCase() === clean || g.name.toLowerCase().includes(clean)
  );
  if (matchedGroup) {
    return { groupId: matchedGroup.id, subgroupId: "all" };
  }
  const matchedSub = subgroups.find(
    (s) => s.id.toLowerCase() === clean || s.name.toLowerCase().includes(clean)
  );
  if (matchedSub) {
    return { groupId: matchedSub.groupId, subgroupId: matchedSub.id };
  }
  return null;
}
