import { type MenuItem } from "@/lib/full-menu-data";
import { type MenuDataState } from "./constants";
import { syncMenuState } from "./storage";

/**
 * Taste Fried Chicken Live Dishes for quick seeding or fallback
 */
export const SAMPLE_RMS_DISHES: Omit<MenuItem, "id">[] = [
  {
    name: "Zinger Burger",
    description:
      "Crispy golden fried chicken fillet with fiery seasoning, layered with chilled iceberg lettuce and house toum mayo on a toasted brioche bun.",
    price: 15,
    groupId: "86",
    groupName: "Food",
    subgroupId: "93",
    subgroupName: "Burgers",
    badge: "CHEF'S PICK",
    image:
      "https://erp-accurtae.s3.ap-south-1.amazonaws.com/arcanum-rms-media/items/1793964825919-df6b42b41cef-zinger.jpg",
    dietary: ["Non-Vegetarian", "Chef's Selection", "Halal"],
    prepTime: "10 mins",
    dmOrder: 1,
  },
  {
    name: "Spicy Chicken Burger",
    description:
      "Spicy hand-breaded chicken breast tossed in Aleppo chili rub, smoked paprika aioli, and pickled peppers on artisan bun.",
    price: 20,
    groupId: "86",
    groupName: "Food",
    subgroupId: "93",
    subgroupName: "Burgers",
    badge: "SPICY",
    image: "/images/dish-chicken.jpg",
    dietary: ["Non-Vegetarian", "Spicy", "Halal"],
    prepTime: "10 mins",
    dmOrder: 2,
  },
  {
    name: "Double Beef Burger",
    description:
      "Double prime smashed beef patties with caramelized sweet shallots, melted aged cheddar, and house mustard glaze.",
    price: 25,
    groupId: "86",
    groupName: "Food",
    subgroupId: "93",
    subgroupName: "Burgers",
    badge: "SIGNATURE",
    image: "/assets/gallery/charred-lamb-chops.jpg",
    dietary: ["Non-Vegetarian", "Halal"],
    prepTime: "12 mins",
    dmOrder: 3,
  },
  {
    name: "Classic Chicken Burger",
    description:
      "Tender seasoned chicken fillet flame-seared, topped with crisp garden greens, sweet pickles, and signature house deli dressing.",
    price: 18,
    groupId: "86",
    groupName: "Food",
    subgroupId: "93",
    subgroupName: "Burgers",
    badge: "POPULAR",
    image: "/images/dish-chicken.jpg",
    dietary: ["Non-Vegetarian", "Halal"],
    prepTime: "10 mins",
    dmOrder: 4,
  },
  {
    name: "Fried Chicken 2 PCS",
    description:
      "Two pieces of crunchy heritage spiced fried chicken, ultra crisp on the outside, juicy within, served with house dip.",
    price: 15,
    groupId: "86",
    groupName: "Food",
    subgroupId: "94",
    subgroupName: "Fried Chicken",
    badge: "POPULAR",
    image: "/images/dish-chicken.jpg",
    dietary: ["Non-Vegetarian", "Halal"],
    prepTime: "10 mins",
    dmOrder: 1,
  },
  {
    name: "Chicken Tikka",
    description:
      "Boneless chicken morsels steeped in aromatic yogurt, coriander, and crushed spices, char-grilled to tender perfection.",
    price: 15,
    groupId: "86",
    groupName: "Food",
    subgroupId: "94",
    subgroupName: "Fried Chicken",
    badge: "CHEF'S PICK",
    image:
      "https://erp-accurtae.s3.ap-south-1.amazonaws.com/arcanum-rms-media/items/1793962747483-c60c3404ac23-gobi.jpg",
    dietary: ["Non-Vegetarian", "Halal"],
    prepTime: "10 mins",
    dmOrder: 2,
  },
  {
    name: "French Fries",
    description:
      "Triple-cooked golden potato batons lightly dusted with sea salt, served with garlic dip.",
    price: 15,
    groupId: "86",
    groupName: "Food",
    subgroupId: "99",
    subgroupName: "Fries",
    badge: "POPULAR",
    image: "/images/crispy-calamari.jpg",
    dietary: ["Vegetarian", "Halal"],
    prepTime: "8 mins",
    dmOrder: 1,
  },
  {
    name: "Iced Coffee",
    description:
      "Slow-extracted cold brew poured over artisan ice cubes with condensed cardamom cream and freshly frothed milk.",
    price: 15,
    groupId: "87",
    groupName: "Beverages",
    subgroupId: "97",
    subgroupName: "Cold Drinks",
    badge: "POPULAR",
    image: "/assets/gallery/roastery-cezve.jpg",
    dietary: ["Vegetarian"],
    prepTime: "5 mins",
    dmOrder: 1,
  },
  {
    name: "Chocolate Brownie",
    description:
      "Warm Belgian dark chocolate fudge brownie with molten center, topped with roasted Aleppo pistachios and vanilla cream.",
    price: 15,
    groupId: "88",
    groupName: "Desserts",
    subgroupId: "102",
    subgroupName: "Chocolate",
    badge: "SIGNATURE",
    image: "/images/dish-lava-cake.jpg",
    dietary: ["Vegetarian"],
    prepTime: "8 mins",
    dmOrder: 1,
  },
];

export const AUTHENTIC_LEBANESE_DISHES = SAMPLE_RMS_DISHES;

/**
 * Seeds the menu with the live Taste Fried Chicken dishes.
 */
export async function seedSampleLebaneseDishes(
  currentState: MenuDataState
): Promise<{ success: boolean; state: MenuDataState; count: number }> {
  const existingNames = new Set(
    currentState.items.map((it) => it.name.trim().toLowerCase())
  );
  const dishesToAdd = SAMPLE_RMS_DISHES.filter(
    (d) => !existingNames.has(d.name.trim().toLowerCase())
  );

  if (dishesToAdd.length === 0) {
    return { success: true, state: currentState, count: 0 };
  }

  const newDishes: MenuItem[] = dishesToAdd.map((d, index) => ({
    ...d,
    id: `dish_${Date.now()}_${index}`,
    createdAt: Date.now() + index,
  }));

  const nextState: MenuDataState = {
    ...currentState,
    items: [...currentState.items, ...newDishes],
  };

  await syncMenuState(nextState);
  return { success: true, state: nextState, count: newDishes.length };
}
