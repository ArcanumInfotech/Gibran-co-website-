import { setDoc } from "firebase/firestore";
import {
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
    ["tfc_menu_live_v3", "tfc_menu_live_v2", "gibran_menu_live_v1", "rms_menu_live_v6", "rms_menu_live_v7"].forEach((k) => {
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
  const groups: MenuGroup[] = Array.isArray(data?.groups) ? (data.groups as MenuGroup[]) : [];

  const subgroups: MenuSubgroup[] = Array.isArray(data?.subgroups)
    ? (data.subgroups as MenuSubgroup[])
    : [];

  let items: MenuItem[] = Array.isArray(data?.items) ? (data.items as MenuItem[]) : [];

  items = items.map((it) => {
    const sub = subgroups.find((s) => s.id === it.subgroupId);
    const grp = groups.find((g) => g.id === it.groupId || g.id === sub?.groupId);
    const validImage = it.image && !it.image.startsWith("/uploads/") ? it.image : "";

    return {
      ...it,
      image: validImage,
      groupId: it.groupId || grp?.id || "",
      groupName: it.groupName || grp?.name || "",
      subgroupId: it.subgroupId || sub?.id || "",
      subgroupName: it.subgroupName || sub?.name || "",
    };
  });

  const seenDishNames = new Set<string>();
  items = items.filter((it) => {
    const key = (it.name || "").trim().toLowerCase();
    if (!key || seenDishNames.has(key) || LEGACY_DUMMY_NAMES.has(key)) return false;
    seenDishNames.add(key);
    return true;
  });

  const categories = buildCategoriesFromGroups(groups, subgroups, items);

  const brand = (data?.brand as MenuDataState["brand"]) || {
    id: 1,
    code: "GBC",
    name: "Gibran & Co.",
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
