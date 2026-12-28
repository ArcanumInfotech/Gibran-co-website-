import { getCacheStatus, getRMSConfig, readDiskCache, writeDiskCache } from "./cache";
import { transformRMSToMenuState } from "./transform";
import type {
  MenuDataState,
  RMSItem,
  RMSMenuData,
  RMSProductsParams,
  RMSProductsResponse,
} from "./types";

let inflightMenuPromise: Promise<RMSMenuData | null> | null = null;

async function fetchAndCacheRestaurantMenu(): Promise<RMSMenuData | null> {
  if (inflightMenuPromise) return inflightMenuPromise;

  const { baseUrl, apiKey } = getRMSConfig();
  const API_URL = `${baseUrl}/menu`;

  inflightMenuPromise = (async () => {
    try {
      const res = await fetch(API_URL, {
        headers: { "x-api-key": apiKey, Accept: "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.data && Array.isArray(json.data.categories)) {
          writeDiskCache(json.data);
          return json.data as RMSMenuData;
        }
      }
      console.warn(`RMS fetch responded with status ${res.status}. Falling back to cached catalog.`);
    } catch (err) {
      console.warn("RMS fetch timeout or error, falling back to cached catalog:", err);
    } finally {
      inflightMenuPromise = null;
    }
    return null;
  })();

  return inflightMenuPromise;
}

export async function getRestaurantMenu(): Promise<RMSMenuData> {
  const { data: cached, isFresh } = getCacheStatus();
  if (cached) {
    if (!isFresh) {
      void fetchAndCacheRestaurantMenu();
    }
    return cached;
  }

  const live = await fetchAndCacheRestaurantMenu();
  if (live) return live;

  return {
    brand: { id: 1, code: "GBC", name: "Gibran & Co.", currency: "AED", logo: null },
    outlet: { id: null, code: null, name: null, address: null, phone: null },
    categories: [],
    groups: [],
  };
}

export async function getRestaurantCategories(): Promise<
  Array<{ id: number; code: string; name: string; nameLocal: string | null; order: number; itemCount: number }>
> {
  const { baseUrl, apiKey } = getRMSConfig();
  try {
    const res = await fetch(`${baseUrl}/categories`, {
      headers: { "x-api-key": apiKey, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.data) && json.data.length > 0) return json.data;
    }
    const menu = await getRestaurantMenu();
    return (menu.categories || []).map((c) => ({
      id: c.id,
      code: c.code,
      name: c.name,
      nameLocal: c.nameLocal,
      order: c.order,
      itemCount: (c.items || []).length,
    }));
  } catch (err) {
    console.warn("RMS categories fetch notice:", err);
  }
  return [];
}

export async function getRestaurantProducts(params: RMSProductsParams = {}): Promise<RMSProductsResponse> {
  const { baseUrl, apiKey } = getRMSConfig();
  const url = new URL(`${baseUrl}/products`);
  if (params.groupId !== undefined) url.searchParams.set("groupId", String(params.groupId));
  if (params.subgroupId !== undefined) url.searchParams.set("subgroupId", String(params.subgroupId));
  if (params.categoryId !== undefined) url.searchParams.set("categoryId", String(params.categoryId));
  if (params.dietary) url.searchParams.set("dietary", params.dietary);
  if (params.signature) url.searchParams.set("signature", "true"); // Signature dishes only
  if (params.q) url.searchParams.set("q", params.q);
  if (params.page) url.searchParams.set("page", String(params.page));
  if (params.limit) url.searchParams.set("limit", String(params.limit));

  try {
    const res = await fetch(url.toString(), {
      headers: { "x-api-key": apiKey, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return (await res.json()) as RMSProductsResponse;
  } catch (err) {
    console.warn("RMS products query timeout or error, filtering cached dishes:", err);
  }

  const cachedMenu = readDiskCache();
  let filtered: RMSItem[] = (cachedMenu?.categories || []).flatMap((c) => c.items);

  if (params.groupId !== undefined) {
    filtered = filtered.filter((it) => String(it.groupId) === String(params.groupId));
  }
  if (params.subgroupId !== undefined) {
    filtered = filtered.filter((it) => String(it.subgroupId) === String(params.subgroupId));
  }
  if (params.dietary) {
    if (params.dietary === "veg") filtered = filtered.filter((it) => it.dietary?.isVeg);
    if (params.dietary === "non_veg") filtered = filtered.filter((it) => !it.dietary?.isVeg);
    if (params.dietary === "vegan") filtered = filtered.filter((it) => it.dietary?.isVegan);
    if (params.dietary === "halal") filtered = filtered.filter((it) => it.dietary?.isHalal);
    if (params.dietary === "spicy") filtered = filtered.filter((it) => it.dietary?.isSpicy);
  }
  if (params.q) {
    const query = params.q.toLowerCase().trim();
    filtered = filtered.filter(
      (it) =>
        it.name.toLowerCase().includes(query) ||
        (it.nameLocal && it.nameLocal.toLowerCase().includes(query)) ||
        (it.code && it.code.toLowerCase().includes(query)) ||
        (it.description && it.description.toLowerCase().includes(query))
    );
  }

  const page = params.page || 1;
  const limit = params.limit || 50;
  const total = filtered.length;
  return {
    success: true,
    pagination: { total, page, limit, totalPages: Math.ceil(total / limit) || 1 },
    data: filtered.slice((page - 1) * limit, page * limit),
  };
}

export async function getRestaurantGroups(): Promise<unknown[]> {
  const { baseUrl, apiKey } = getRMSConfig();
  try {
    const res = await fetch(`${baseUrl}/groups`, {
      headers: { "x-api-key": apiKey, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (res.ok) {
      const json = await res.json();
      return json.data || [];
    }
  } catch (err) {
    console.warn("RMS groups fetch notice:", err);
  }
  return [];
}

export async function getRestaurantMenuState(): Promise<MenuDataState> {
  const rmsData = await getRestaurantMenu();
  return transformRMSToMenuState(rmsData);
}
