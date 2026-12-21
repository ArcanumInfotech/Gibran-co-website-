import type { MenuItem, MenuGroup, MenuSubgroup, DietaryTag } from "@/lib/full-menu-data";
import type { MenuDataState } from "@/lib/firebase-menu";

export interface DishFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (dish: MenuItem) => void;
  menuState: MenuDataState;
  onQuickAddGroup?: (name: string) => Promise<MenuGroup>;
  onQuickAddSubgroup?: (groupId: string, name: string) => Promise<MenuSubgroup>;
  initialGroupId?: string;
  initialSubgroupId?: string;
  editItem?: MenuItem | null;
}

export const AVAILABLE_DIETARY: DietaryTag[] = [
  "Vegetarian",
  "Non-Vegetarian",
  "Gluten-Free",
  "Chef's Selection",
];

export const AVAILABLE_BADGES = [
  "",
  "CHEF'S PICK",
  "POPULAR",
  "HOUSE FAVOURITE",
  "VEGETARIAN",
  "SIGNATURE",
] as const;

export const PRESET_FOOD_PHOTOS = [
  { label: "Hummus bil Lahme", url: "/assets/gallery/hummus-tahini-mezza.jpg" },
  { label: "Heritage Fattoush", url: "/assets/gallery/levantine-fattoush.jpg" },
  { label: "Truffle Zaatar", url: "/assets/gallery/woodfired-zaatar.jpg" },
  { label: "Crispy Calamari", url: "/images/crispy-calamari.jpg" },
  { label: "Charred Lamb Chops", url: "/assets/gallery/charred-lamb-chops.jpg" },
  { label: "Grilled Sea Bass", url: "/assets/gallery/grilled-sea-bass.jpg" },
  { label: "Saffron Risotto", url: "/images/dish-risotto.jpg" },
  { label: "Roast Baby Chicken", url: "/images/dish-chicken.jpg" },
  { label: "Baklava with Ashta", url: "/assets/gallery/baklava-ashta.jpg" },
  { label: "Molten Lava Cake", url: "/images/dish-lava-cake.jpg" },
  { label: "Wild Berry Tart", url: "/images/dish-fruit-tart.jpg" },
  { label: "Cardamom Coffee", url: "/assets/gallery/roastery-cezve.jpg" },
];

export function resolveDishDefaults(
  editItem: MenuItem | null | undefined,
  initialGroupId: string | undefined,
  initialSubgroupId: string | undefined,
  groups: MenuGroup[],
  subgroups: MenuSubgroup[]
) {
  if (editItem) {
    return {
      name: editItem.name || "",
      description: editItem.description || "",
      price: (editItem.price ?? "") as number | "",
      badge: editItem.badge || "",
      dietary: editItem.dietary?.filter((d) => d !== "All") || [],
      image: editItem.image || "/images/dish-risotto.jpg",
      customImageUrl: editItem.image || "",
      ingredientsInput: editItem.ingredients?.join(", ") || "",
      calories: editItem.calories || "",
      prepTime: editItem.prepTime || "",
      winePairing: editItem.winePairing || "",
      groupId: editItem.groupId || groups[0]?.id || "food",
      subgroupId: editItem.subgroupId || subgroups[0]?.id || "starters",
    };
  }
  const defaultGrp = initialGroupId || groups[0]?.id || "food";
  const defaultSubs = subgroups.filter((s) => s.groupId === defaultGrp);
  return {
    name: "",
    description: "",
    price: "" as number | "",
    badge: "",
    dietary: [] as DietaryTag[],
    image: "/images/dish-risotto.jpg",
    customImageUrl: "",
    ingredientsInput: "",
    calories: "",
    prepTime: "",
    winePairing: "",
    groupId: defaultGrp,
    subgroupId: initialSubgroupId || defaultSubs[0]?.id || subgroups[0]?.id || "starters",
  };
}
