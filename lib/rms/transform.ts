import {
  type DietaryTag,
  type MenuGroup,
  type MenuItem,
  type MenuSubgroup,
  buildCategoriesFromGroups,
} from "@/lib/full-menu-data";
import type { MenuDataState, RMSMenuData } from "./types";

export function transformRMSToMenuState(rmsData: RMSMenuData): MenuDataState {
  const currency = rmsData.brand?.currency || "AED";
  const sortedCategories = [...(rmsData.categories || [])].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  const groups: MenuGroup[] = [];
  const subgroups: MenuSubgroup[] = [];
  const items: MenuItem[] = [];
  const seenSubgroups = new Set<string>();
  const seenItems = new Set<string>();

  sortedCategories.forEach((cat, catIdx) => {
    const groupId = String(cat.id);
    const groupName = cat.name || `Category ${catIdx + 1}`;

    groups.push({
      id: groupId,
      code: cat.code,
      name: groupName,
      nameLocal: cat.nameLocal,
      description: cat.description || "",
      descLocal: cat.descLocal,
      order: cat.order || catIdx + 1,
    });

    const sortedItems = [...(cat.items || [])].sort(
      (a, b) => (a.dmOrder ?? a.id) - (b.dmOrder ?? b.id)
    );

    sortedItems.forEach((it) => {
      if (it.price <= 0 && it.name.toLowerCase().includes("open item")) return;

      const itemId = String(it.id);
      if (seenItems.has(itemId)) return;
      seenItems.add(itemId);

      const subId = it.subgroupId ? String(it.subgroupId) : `${groupId}-general`;
      const subName = it.subgroupName || "Specialties";

      if (!seenSubgroups.has(subId)) {
        seenSubgroups.add(subId);
        subgroups.push({
          id: subId,
          groupId,
          name: subName,
          nameLocal: null,
          description: "",
          order: subgroups.filter((s) => s.groupId === groupId).length + 1,
        });
      }

      const dietary: DietaryTag[] = ["All", it.dietary?.isVeg ? "Vegetarian" : "Non-Vegetarian"];
      if (it.dietary?.isVegan) dietary.push("Vegan");
      if (it.dietary?.isHalal) dietary.push("Halal");
      if (it.dietary?.isSpicy) dietary.push("Spicy");

      const rawSig = Boolean((it as { isSignature?: boolean }).isSignature);
      const rawBadge = ((it as { badge?: string }).badge || "").trim();
      const isSignature = rawSig || rawBadge.toLowerCase().includes("signature");

      if (isSignature) dietary.push("Chef's Selection");

      const description = it.description?.trim() || "";

      const image =
        it.image && it.image.trim().length > 0
          ? it.image.trim()
          : it.images?.[0]?.trim() || "";

      items.push({
        id: itemId,
        code: it.code,
        name: it.name,
        nameLocal: it.nameLocal,
        description,
        descriptionLocal: it.descriptionLocal,
        price: Number(it.price) || 0,
        currency,
        cookingTime: it.cookingTime,
        categoryId: it.categoryId ? String(it.categoryId) : groupId,
        categoryName: it.categoryName || groupName,
        dmOrder: it.dmOrder,
        groupId,
        groupName,
        subgroupId: subId,
        subgroupName: subName,
        badge: rawBadge,
        isSignature,
        image,
        images: it.images || [],
        dietary,
        rawDietary: it.dietary,
        prepTime: it.cookingTime ? `${it.cookingTime} mins` : undefined,
        isAvailable: it.isAvailable ?? true,
        createdAt: it.id,
      });
    });
  });

  if (subgroups.length === 0) {
    groups.forEach((g) => {
      subgroups.push({
        id: `${g.id}-all`,
        groupId: g.id,
        name: `All ${g.name}`,
        description: `Explore all ${g.name.toLowerCase()} selections`,
        order: 1,
      });
    });
  }

  return {
    groups,
    subgroups,
    items,
    categories: buildCategoriesFromGroups(groups, subgroups, items),
    brand: rmsData.brand,
  };
}
