import {
  type DietaryTag,
  type MenuGroup,
  type MenuItem,
  type MenuSubgroup,
  buildCategoriesFromGroups,
} from "@/lib/full-menu-data";
import type { MenuDataState, RMSMenuData } from "./types";

const DEFAULT_DISH_DESCRIPTIONS: Record<string, string> = {
  "zinger burger":
    "Crisp golden fried chicken fillet with fiery seasoning, layered with chilled iceberg lettuce and house toum mayo on a toasted brioche bun.",
  "classic chicken burger":
    "Tender seasoned chicken fillet flame-seared, topped with crisp garden greens, sweet pickles, and signature house deli dressing.",
  "spicy chicken burger":
    "Spicy hand-breaded chicken breast tossed in Aleppo chili rub, smoked paprika aioli, and pickled peppers on artisan bun.",
  "double beef burger":
    "Double prime smashed beef patties with caramelized sweet shallots, melted aged cheddar, and house mustard glaze.",
  "french fries":
    "Triple-cooked golden potato batons lightly dusted with wild Mediterranean sumac and sea salt, served with garlic dip.",
  "chicken tikka":
    "Boneless chicken morsels steeped in aromatic yogurt, coriander, and crushed spices, char-grilled to tender perfection.",
  "fried chicken 2 pcs":
    "Two pieces of crunchy heritage spiced fried chicken, ultra crisp on the outside, juicy within, served with house dip.",
  "iced coffee":
    "Slow-extracted cold brew poured over artisan ice cubes with condensed cardamom cream and freshly frothed milk.",
  "chocolate brownie":
    "Warm Belgian dark chocolate fudge brownie with molten center, topped with roasted Aleppo pistachios and vanilla cream.",
};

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
      description: cat.description || `Artisanal ${groupName.toLowerCase()} selections crafted to order.`,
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
          description: `Freshly prepared ${subName.toLowerCase()} made with authentic ingredients.`,
          order: subgroups.filter((s) => s.groupId === groupId).length + 1,
        });
      }

      const dietary: DietaryTag[] = ["All", it.dietary?.isVeg ? "Vegetarian" : "Non-Vegetarian"];
      if (it.dietary?.isVegan) dietary.push("Vegan");
      if (it.dietary?.isHalal) dietary.push("Halal");
      if (it.dietary?.isSpicy) dietary.push("Spicy");
      if (it.price >= 20 || it.code === "ZB001") dietary.push("Chef's Selection");

      let badge = "POPULAR";
      if (it.dietary?.isSpicy) badge = "SPICY";
      else if (it.dietary?.isVeg) badge = "VEGETARIAN";
      else if (it.price >= 25) badge = "SIGNATURE";
      else if (it.name.toLowerCase().includes("zinger") || it.name.toLowerCase().includes("tikka")) {
        badge = "CHEF'S PICK";
      } else if (it.code.endsWith("01")) badge = "HOUSE FAVOURITE";

      const lowerName = it.name.toLowerCase().trim();
      const description =
        it.description?.trim() ||
        DEFAULT_DISH_DESCRIPTIONS[lowerName] ||
        `Freshly prepared ${it.name} made with handpicked ingredients and distinct spices.`;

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
        badge,
        isSignature: it.price >= 20 || it.code === "ZB001",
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
