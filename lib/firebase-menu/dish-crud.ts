import { type MenuItem } from "@/lib/full-menu-data";
import { type MenuDataState } from "./constants";
import { syncMenuState } from "./storage";

export async function addDishToFirebase(
  dish: Omit<MenuItem, "id"> & { id?: string },
  currentState: MenuDataState
): Promise<{ success: boolean; item: MenuItem; state: MenuDataState }> {
  const slug = (dish.name || "dish")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const id = dish.id || `${slug}-${Date.now().toString().slice(-4)}`;

  const dietary = Array.from(new Set(["All", ...(dish.dietary || [])])) as MenuItem["dietary"];
  const group = currentState.groups.find((g) => g.id === dish.groupId);
  const subgroup = currentState.subgroups.find((s) => s.id === dish.subgroupId);

  const newItem: MenuItem = {
    id,
    name: dish.name.trim(),
    description: dish.description?.trim() || "",
    price: Number(dish.price) || 0,
    groupId: dish.groupId || group?.id || currentState.groups[0]?.id || "food",
    groupName: group?.name || dish.groupName || "Food Menu",
    subgroupId: dish.subgroupId || subgroup?.id || currentState.subgroups[0]?.id || "starters",
    subgroupName: subgroup?.name || dish.subgroupName || "Starters & Mezze",
    badge: dish.badge || undefined,
    image: dish.image || "/images/dish-risotto.jpg",
    dietary,
    calories: dish.calories?.trim() || undefined,
    prepTime: dish.prepTime?.trim() || undefined,
    winePairing: dish.winePairing?.trim() || undefined,
    ingredients: dish.ingredients?.filter((i) => i.trim().length > 0) || [],
    createdAt: Date.now(),
  };

  const updatedItems = [newItem, ...currentState.items.filter((it) => it.id !== newItem.id)];
  const nextState: MenuDataState = {
    ...currentState,
    items: updatedItems,
  };

  await syncMenuState(nextState);
  return { success: true, item: newItem, state: nextState };
}

export async function updateDishInFirebase(
  dishId: string,
  updates: Partial<MenuItem>,
  currentState: MenuDataState
): Promise<{ success: boolean; item: MenuItem; state: MenuDataState }> {
  const existing = currentState.items.find((it) => it.id === dishId);
  if (!existing) {
    throw new Error(`Dish '${dishId}' not found`);
  }

  const group = updates.groupId
    ? currentState.groups.find((g) => g.id === updates.groupId)
    : currentState.groups.find((g) => g.id === existing.groupId);

  const subgroup = updates.subgroupId
    ? currentState.subgroups.find((s) => s.id === updates.subgroupId)
    : currentState.subgroups.find((s) => s.id === existing.subgroupId);

  const updatedItem: MenuItem = {
    ...existing,
    ...updates,
    groupName: group?.name || updates.groupName || existing.groupName,
    subgroupName: subgroup?.name || updates.subgroupName || existing.subgroupName,
    price: updates.price !== undefined ? Number(updates.price) : existing.price,
    dietary: updates.dietary
      ? (Array.from(new Set(["All", ...updates.dietary])) as MenuItem["dietary"])
      : existing.dietary,
  };

  const updatedItems = currentState.items.map((it) => (it.id === dishId ? updatedItem : it));
  const nextState: MenuDataState = {
    ...currentState,
    items: updatedItems,
  };

  await syncMenuState(nextState);
  return { success: true, item: updatedItem, state: nextState };
}

export async function deleteDishFromFirebase(
  dishId: string,
  currentState: MenuDataState
): Promise<{ success: boolean; state: MenuDataState }> {
  const updatedItems = currentState.items.filter((it) => it.id !== dishId);
  const nextState: MenuDataState = {
    ...currentState,
    items: updatedItems,
  };

  await syncMenuState(nextState);
  return { success: true, state: nextState };
}

/**
 * Clears ALL dishes from the menu completely (sets dishes to empty array []).
 */
export async function clearAllDishesFromFirebase(
  currentState: MenuDataState
): Promise<{ success: boolean; state: MenuDataState }> {
  const nextState: MenuDataState = {
    ...currentState,
    items: [],
  };

  await syncMenuState(nextState);
  return { success: true, state: nextState };
}

/**
 * Converts an image file to an optimized, lightweight Base64 data URL (<40KB)
 * completely in the client browser using HTML5 Canvas.
 */
export async function convertImageToBase64(
  file: File,
  maxDim = 800,
  quality = 0.75
): Promise<string> {
  if (typeof window === "undefined") return "";

  return new Promise((resolve, reject) => {
    if (file.type === "image/svg+xml") {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      if (!src) return resolve("");

      const img = new window.Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        } else {
          resolve(src);
        }
      };
      img.onerror = () => resolve(src);
      img.src = src;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const uploadDishImageToFirebase = convertImageToBase64;
