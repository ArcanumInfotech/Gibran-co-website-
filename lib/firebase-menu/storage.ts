import { setDoc } from "firebase/firestore";
import {
  DEFAULT_MENU_GROUPS,
  DEFAULT_MENU_SUBGROUPS,
  DEFAULT_MENU_ITEMS,
  buildCategoriesFromGroups,
  type MenuGroup,
  type MenuSubgroup,
  type MenuItem,
} from "@/lib/full-menu-data";
import {
  type MenuDataState,
  MENU_DOC_REF,
  LOCAL_STORAGE_KEY,
  LEGACY_DUMMY_NAMES,
} from "./constants";

export function getLocalStoredState(): MenuDataState | null {
  if (typeof window === "undefined") return null;
  try {
    // Purge legacy caches that held dummy dishes
    ["tfc_menu_live_v3", "tfc_menu_live_v2", "gibran_menu_live_v1"].forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {}
    });

    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.groups) && Array.isArray(parsed.subgroups)) {
        const normalized = normalizeFirestoreData(parsed);
        const hasLegacy = normalized.items.some((it) =>
          LEGACY_DUMMY_NAMES.has((it.name || "").trim().toLowerCase())
        );
        if (hasLegacy) {
          localStorage.removeItem(LOCAL_STORAGE_KEY);
          return null;
        }
        return normalized;
      }
    }
  } catch {
    // Ignore storage parse errors
  }
  return null;
}

export function saveLocalStoredState(state: MenuDataState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent("gibran-menu-updated", { detail: state }));
  } catch {
    // Ignore storage write errors
  }
}

/**
 * Normalizes document data from Firestore into full MenuDataState.
 */
export function normalizeFirestoreData(
  data: Record<string, unknown> | undefined
): MenuDataState {
  const groups: MenuGroup[] =
    Array.isArray(data?.groups) && (data.groups as MenuGroup[]).length > 0
      ? (data.groups as MenuGroup[])
      : DEFAULT_MENU_GROUPS;

  const subgroups: MenuSubgroup[] =
    Array.isArray(data?.subgroups) && (data.subgroups as MenuSubgroup[]).length > 0
      ? (data.subgroups as MenuSubgroup[])
      : DEFAULT_MENU_SUBGROUPS;

  let items: MenuItem[] = Array.isArray(data?.items) ? (data.items as MenuItem[]) : [];

  items = items.map((it) => {
    const sub = subgroups.find((s) => s.id === it.subgroupId) || subgroups[0];
    const grp = groups.find((g) => g.id === it.groupId || g.id === sub?.groupId) || groups[0];

    let validImage = it.image;
    if (!validImage || validImage.startsWith("/uploads/")) {
      const lowerName = (it.name || "").toLowerCase();
      if (lowerName.includes("chocolate") || lowerName.includes("brownie") || lowerName.includes("cake")) {
        validImage = "/images/dish-lava-cake.jpg";
      } else if (lowerName.includes("coffee") || lowerName.includes("drink")) {
        validImage = "/assets/gallery/roastery-cezve.jpg";
      } else if (lowerName.includes("fries")) {
        validImage = "/images/crispy-calamari.jpg";
      } else {
        validImage = "/images/dish-chicken.jpg";
      }
    }

    return {
      ...it,
      image: validImage,
      groupId: it.groupId || grp?.id || "86",
      groupName: it.groupName || grp?.name || "Food",
      subgroupId: it.subgroupId || sub?.id || "93",
      subgroupName: it.subgroupName || sub?.name || "Burgers",
    };
  });

  const seenDishNames = new Set<string>();
  items = items.filter((it) => {
    const key = (it.name || "").trim().toLowerCase();
    if (!key || seenDishNames.has(key) || LEGACY_DUMMY_NAMES.has(key)) return false;
    seenDishNames.add(key);
    return true;
  });

  if (items.length === 0) {
    items = DEFAULT_MENU_ITEMS;
  }

  const categories = buildCategoriesFromGroups(groups, subgroups, items);

  const brand = (data?.brand as MenuDataState["brand"]) || {
    id: 1,
    code: "TFC001",
    name: "Taste Fried Chicken",
    currency: "AED",
    logo: null,
  };

  const outlet = (data?.outlet as MenuDataState["outlet"]) || {
    id: 1,
    code: "LULU",
    name: "All Branches / Brand Default",
    address: null,
    phone: null,
  };

  return { groups, subgroups, items, categories, brand, outlet };
}

/**
 * Persists updated state to both local storage and Firestore.
 */
export async function syncMenuState(state: MenuDataState): Promise<void> {
  const categories = buildCategoriesFromGroups(state.groups, state.subgroups, state.items);
  const fullState: MenuDataState = {
    ...state,
    categories,
  };

  saveLocalStoredState(fullState);

  try {
    await setDoc(
      MENU_DOC_REF(),
      {
        groups: fullState.groups,
        subgroups: fullState.subgroups,
        items: fullState.items,
        categories: fullState.categories,
        updatedAt: Date.now(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("Saved locally, Firestore sync note:", err);
  }
}
