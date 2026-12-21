import type { DietaryTag, MenuGroup, MenuItem, MenuSubgroup } from "@/lib/full-menu-data";
import {
  addDishToFirebase,
  updateDishInFirebase,
  type MenuDataState,
} from "@/lib/firebase-menu";

export async function saveDishPayload({
  isEditing,
  editItem,
  menuState,
  groups,
  subgroups,
  groupId,
  subgroupId,
  name,
  description,
  price,
  badge,
  image,
  selectedDietary,
  ingredientsInput,
  calories,
  prepTime,
  winePairing,
}: {
  isEditing: boolean;
  editItem: MenuItem | null;
  menuState: MenuDataState;
  groups: MenuGroup[];
  subgroups: MenuSubgroup[];
  groupId: string;
  subgroupId: string;
  name: string;
  description: string;
  price: number;
  badge: string;
  image: string;
  selectedDietary: DietaryTag[];
  ingredientsInput: string;
  calories: string;
  prepTime: string;
  winePairing: string;
}): Promise<MenuItem> {
  const ingredients = ingredientsInput
    .split(/[,;\n]+/)
    .map((i) => i.trim())
    .filter((i) => i.length > 0);

  const selGroup = groups.find((g) => g.id === groupId);
  const selSubgroup = subgroups.find((s) => s.id === subgroupId);

  const dishPayload = {
    name: name.trim(),
    description: description.trim(),
    price,
    groupId,
    groupName: selGroup?.name || "Food Menu",
    subgroupId,
    subgroupName: selSubgroup?.name || "Starters & Mezze",
    badge: badge ? (badge as MenuItem["badge"]) : undefined,
    image: image || "/images/dish-risotto.jpg",
    dietary: ["All", ...selectedDietary] as MenuItem["dietary"],
    ingredients: ingredients.length > 0 ? ingredients : undefined,
    calories: calories.trim() || undefined,
    prepTime: prepTime.trim() || undefined,
    winePairing: winePairing.trim() || undefined,
  };

  if (isEditing && editItem) {
    const res = await updateDishInFirebase(editItem.id, dishPayload, menuState);
    return res.item;
  }
  const res = await addDishToFirebase(dishPayload, menuState);
  return res.item;
}
