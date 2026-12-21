import type { MenuCategoryData, MenuGroup, MenuItem, MenuSubgroup } from "./types";

export const DEFAULT_MENU_GROUPS: MenuGroup[] = [
  { id: "86", code: "GRP00", name: "Food", order: 1, description: "Crispy fried chicken, signature burgers, and golden fries" },
  { id: "87", code: "GRP01", name: "Beverages", order: 2, description: "Refreshing cold drinks and artisan coffees" },
  { id: "88", code: "GRP02", name: "Desserts", order: 3, description: "Rich dark chocolate brownies and sweets" },
  { id: "89", code: "GRP03", name: "Combos", order: 4, description: "Value combos and meal deals" },
];

export const DEFAULT_MENU_SUBGROUPS: MenuSubgroup[] = [
  { id: "93", groupId: "86", name: "Burgers", code: "SG00", order: 1, description: "Zinger, classic and specialty burgers crafted fresh." },
  { id: "94", groupId: "86", name: "Fried Chicken", code: "SG01", order: 2, description: "Heritage spiced fried chicken and chicken tikka." },
  { id: "99", groupId: "86", name: "Fries", code: "SG02", order: 3, description: "Triple-cooked seasoned golden fries and sides." },
  { id: "97", groupId: "87", name: "Cold Drinks", code: "SG04", order: 1, description: "Refreshing cold drinks and iced coffees." },
  { id: "102", groupId: "88", name: "Chocolate", code: "SGCHO", order: 1, description: "Decadent dark chocolate brownies." },
];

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
  groups: MenuGroup[] = DEFAULT_MENU_GROUPS,
  subgroups: MenuSubgroup[] = DEFAULT_MENU_SUBGROUPS,
  items: MenuItem[] = []
): MenuCategoryData[] {
  if (!subgroups || subgroups.length === 0) {
    const sortedItems = [...items].sort((a, b) => (a.dmOrder ?? 999) - (b.dmOrder ?? 999));
    return [
      {
        id: "all",
        label: "All Selections",
        icon: "signatures",
        count: sortedItems.length,
        order: 1,
        eyebrow: "TASTE FRIED CHICKEN",
        title: "Digital Menu",
        subtitle: "Explore our freshly prepared creations",
        collectionBadge: "TFC MENU",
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
        eyebrow: "TASTE FRIED CHICKEN",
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
