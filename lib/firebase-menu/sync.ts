import { getDoc, setDoc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { type MenuItem } from "@/lib/full-menu-data";
import { type MenuDataState, MENU_DOC_REF, INITIAL_DEFAULT_STATE } from "./constants";
import { getLocalStoredState, saveLocalStoredState, normalizeFirestoreData } from "./storage";

/**
 * Checks live connection to Firestore and returns connectivity diagnostic.
 */
export async function checkFirestoreConnection(): Promise<{
  connected: boolean;
  projectId: string;
  error?: string;
}> {
  const projectId = db.app.options.projectId || "unknown";
  try {
    await getDoc(MENU_DOC_REF());
    return { connected: true, projectId };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { connected: false, projectId, error: msg };
  }
}

/**
 * Loads menu data directly from RMS or Firebase Firestore, falling back to local cache or defaults.
 */
export async function getMenuFromFirebase(): Promise<MenuDataState> {
  const local = getLocalStoredState();

  try {
    if (typeof window !== "undefined") {
      const res = await fetch("/api/menu");
      const json = await res.json();
      if (json.success && json.data && Array.isArray(json.data.items) && json.data.items.length > 0) {
        saveLocalStoredState(json.data);
        return json.data;
      }
    } else {
      const { getRestaurantMenuState } = await import("@/lib/rms-menu");
      const rmsState = await getRestaurantMenuState();
      if (rmsState && rmsState.items && rmsState.items.length > 0) {
        saveLocalStoredState(rmsState);
        return rmsState;
      }
    }
  } catch (err) {
    console.warn("RMS menu fetch notice, checking local/Firestore:", err);
  }

  try {
    const snap = await getDoc(MENU_DOC_REF());
    if (snap.exists()) {
      const state = normalizeFirestoreData(snap.data());
      saveLocalStoredState(state);
      return state;
    } else {
      await setDoc(MENU_DOC_REF(), {
        groups: INITIAL_DEFAULT_STATE.groups,
        subgroups: INITIAL_DEFAULT_STATE.subgroups,
        items: [],
        categories: INITIAL_DEFAULT_STATE.categories,
        updatedAt: Date.now(),
      });
      saveLocalStoredState(INITIAL_DEFAULT_STATE);
      return INITIAL_DEFAULT_STATE;
    }
  } catch (err) {
    console.warn("Firestore menu fetch fallback:", err);
  }

  return local || INITIAL_DEFAULT_STATE;
}

/**
 * Explicitly synchronizes the menu state with the external RMS catalog.
 */
export async function syncWithRMS(): Promise<MenuDataState> {
  if (typeof window !== "undefined") {
    const res = await fetch("/api/menu");
    const json = await res.json();
    if (json.success && json.data && Array.isArray(json.data.items) && json.data.items.length > 0) {
      saveLocalStoredState(json.data);
      return json.data;
    }
  } else {
    const { getRestaurantMenuState } = await import("@/lib/rms-menu");
    const rmsState = await getRestaurantMenuState();
    if (rmsState && rmsState.items && rmsState.items.length > 0) {
      saveLocalStoredState(rmsState);
      return rmsState;
    }
  }
  return getLocalStoredState() || INITIAL_DEFAULT_STATE;
}

/**
 * Real-time listener for menu updates directly from Firebase Firestore and RMS API.
 */
export function subscribeToFirebaseMenu(
  onUpdate: (state: MenuDataState) => void
): () => void {
  const cached = getLocalStoredState();
  onUpdate(cached || INITIAL_DEFAULT_STATE);

  let isDestroyed = false;
  let lastItemFingerprint = cached
    ? cached.items.map((i) => `${i.id}_${i.price}_${i.isAvailable}`).join("|")
    : "";

  const fetchFreshMenu = async () => {
    if (typeof window === "undefined" || isDestroyed) return;
    try {
      const res = await fetch(`/api/menu?_t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && json.data && Array.isArray(json.data.items)) {
        const fingerprint = json.data.items
          .map((i: MenuItem) => `${i.id}_${i.price}_${i.isAvailable}`)
          .join("|");

        if (fingerprint !== lastItemFingerprint) {
          lastItemFingerprint = fingerprint;
          saveLocalStoredState(json.data);
          onUpdate(json.data);
        }
      }
    } catch {
      // Quiet background check failure
    }
  };

  fetchFreshMenu();
  const pollTimer = setInterval(fetchFreshMenu, 6000);

  const handleFocus = () => fetchFreshMenu();
  const handleVisibility = () => {
    if (document.visibilityState === "visible") fetchFreshMenu();
  };

  if (typeof window !== "undefined") {
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);
  }

  let unsubscribeFirestore: (() => void) | null = null;
  try {
    unsubscribeFirestore = onSnapshot(
      MENU_DOC_REF(),
      (snap) => {
        if (snap.exists()) {
          const docData = snap.data();
          if (docData?.syncedFromRMS) {
            const state = normalizeFirestoreData(docData);
            if (state.items && state.items.length > 0) {
              const fingerprint = state.items
                .map((i) => `${i.id}_${i.price}_${i.isAvailable}`)
                .join("|");
              if (fingerprint !== lastItemFingerprint) {
                lastItemFingerprint = fingerprint;
                saveLocalStoredState(state);
                onUpdate(state);
              }
            }
          }
        }
      },
      (err) => {
        console.warn("Firestore snapshot listener notice:", err.message);
      }
    );
  } catch (err) {
    console.warn("Could not bind Firestore listener:", err);
  }

  const handleLocalUpdate = (e: Event) => {
    const customEvent = e as CustomEvent<MenuDataState>;
    if (customEvent.detail?.groups) {
      onUpdate(customEvent.detail);
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("gibran-menu-updated", handleLocalUpdate);
  }

  return () => {
    isDestroyed = true;
    clearInterval(pollTimer);
    if (typeof window !== "undefined") {
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("gibran-menu-updated", handleLocalUpdate);
    }
    if (unsubscribeFirestore) unsubscribeFirestore();
  };
}
