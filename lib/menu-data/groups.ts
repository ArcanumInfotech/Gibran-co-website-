import type { MenuCategoryData, MenuGroup, MenuItem, MenuSubgroup } from "./types";

function getCategoryIcon(name: string): MenuCategoryData["icon"] {
  const lower = name.toLowerCase();
  if (lower.includes("burger") || lower.includes("chicken") || lower.includes("food")) return "mains";
  if (lower.includes("bever") || lower.includes("drink") || lower.includes("coffee")) return "beverages";
  if (lower.includes("dessert") || lower.includes("brownie") || lower.includes("sweet")) return "desserts";
  if (lower.includes("fries") || lower.includes("starter") || lower.includes("appetizer")) return "starters";
  return "signatures";
}

function getCategoryBanner(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("dessert") || lower.includes("brownie") || lower.includes("chocolate")) {
    return "/images/dish-lava-cake.jpg";
  }
  if (lower.includes("bever") || lower.includes("drink") || lower.includes("coffee")) {
    return "/assets/gallery/roastery-cezve.jpg";
  }
  if (lower.includes("fries") || lower.includes("side")) {
    return "/images/crispy-calamari.jpg";
  }
  return "/images/dish-chicken.jpg";
}

/**
 * Builds standard MenuCategoryData array dynamically from Groups, Subgroups, and Dishes.
 */
export function buildCategoriesFromGroups(
  groups: MenuGroup[] = [],
  subgroups: MenuSubgroup[] = [],
  items: MenuItem[] = []
): MenuCategoryData[] {
  if (groups.length === 0) return [];
  if (!subgroups || subgroups.length === 0) {
    const sortedItems = [...items].sort((a, b) => (a.dmOrder ?? 999) - (b.dmOrder ?? 999));
    return [
      {
        id: "all",
        label: "All Selections",
        icon: "signatures",
        count: sortedItems.length,
        order: 1,
        eyebrow: "GIBRAN & CO.",
        title: "Digital Menu",
        subtitle: "Explore our freshly prepared creations",
        collectionBadge: "MENU",
        bannerImage: "/images/dish-chicken.jpg",
        items: sortedItems,
      },
    ];
  }

  const sortedGroups = [...groups].sort((a, b) => (a.order || 0) - (b.order || 0));
  const categories: MenuCategoryData[] = [];

  sortedGroups.forEach((group, grpIdx) => {
    const groupSubgroups = subgroups
      .filter((s) => s.groupId === group.id)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    if (groupSubgroups.length === 0) {
      const groupItems = items
        .filter((it) => it.groupId === group.id || it.groupName?.toLowerCase() === group.name.toLowerCase())
        .sort((a, b) => (a.dmOrder ?? 999) - (b.dmOrder ?? 999));

      categories.push({
        id: group.id,
        code: group.code,
        label: group.name,
        nameLocal: group.nameLocal,
        icon: getCategoryIcon(group.name),
        count: groupItems.length,
        order: group.order || grpIdx + 1,
        eyebrow: "GIBRAN & CO.",
        title: group.name,
        subtitle: group.description || `Freshly prepared ${group.name.toLowerCase()} crafted to order.`,
        collectionBadge: `${group.name.toUpperCase()} SELECTION`,
        bannerImage: getCategoryBanner(group.name),
        items: groupItems,
      });
      return;
    }

    groupSubgroups.forEach((sub, subIdx) => {
      const subItems = items
        .filter((item) => (item.subgroupId ? item.subgroupId === sub.id : item.groupId === group.id))
        .sort((a, b) => (a.dmOrder ?? 999) - (b.dmOrder ?? 999));

      categories.push({
        id: sub.id,
        code: sub.code,
        label: sub.name,
        nameLocal: sub.nameLocal,
        icon: getCategoryIcon(sub.name),
        count: subItems.length,
        order: (group.order || 1) * 10 + (sub.order || subIdx + 1),
        eyebrow: group.name.toUpperCase(),
        title: sub.name,
        subtitle: sub.description || `Freshly prepared ${sub.name.toLowerCase()} made to order.`,
        collectionBadge: `${sub.name.toUpperCase()} COLLECTION`,
        bannerImage: getCategoryBanner(sub.name),
        items: subItems,
      });
    });
  });

  return categories;
}
