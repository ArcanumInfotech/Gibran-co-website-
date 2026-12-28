import fs from "fs";
import path from "path";
import type { RMSMenuData } from "./types";

const DEFAULT_API_URL = "https://rms.platinumclub.ae/api/v1/external";
const DEFAULT_API_KEY =
  "rms_ext_eyJjb21wYW55SWQiOjEwMywiZGl2aXNpb25JZCI6bnVsbCwiY29tcGFueUNvZGUiOiJHQkMiLCJuYW1lIjoiT2ZmaWNpYWwgV2Vic2l0ZSIsInNjb3BlIjoiY2F0YWxvZzpyZWFkIiwiY3JlYXRlZEF0IjoxNzk3OTMyNTMxNDY4fQ.B9t8uUVhdVFS0XEQK_SUUJpREoG58id03YmIdIVzID0";

export function getRMSConfig() {
  const rawUrl =
    process.env.RMS_EXTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_RMS_EXTERNAL_API_URL ||
    DEFAULT_API_URL;
  // Normalize base URL: strip trailing slashes and accidental trailing `/menu`
  const baseUrl = rawUrl.trim().replace(/\/+$/, "").replace(/\/menu$/i, "");
  const apiKey =
    process.env.RMS_EXTERNAL_API_KEY ||
    process.env.NEXT_PUBLIC_RMS_EXTERNAL_API_KEY ||
    DEFAULT_API_KEY;

  return { baseUrl, apiKey };
}

const CACHE_FILE_PATH = path.join(process.cwd(), ".rms-menu-cache.json");
const CACHE_TTL_MS = 60_000;
let memoryCache: RMSMenuData | null = null;
let memoryCacheUpdatedAt = 0;

export function getCacheStatus(): { data: RMSMenuData | null; isFresh: boolean } {
  const now = Date.now();
  if (memoryCache) {
    return { data: memoryCache, isFresh: now - memoryCacheUpdatedAt < CACHE_TTL_MS };
  }
  try {
    if (fs.existsSync(CACHE_FILE_PATH)) {
      const stat = fs.statSync(CACHE_FILE_PATH);
      const raw = fs.readFileSync(CACHE_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.categories)) {
        memoryCache = parsed;
        memoryCacheUpdatedAt = stat.mtimeMs;
        return { data: parsed, isFresh: now - stat.mtimeMs < CACHE_TTL_MS };
      }
    }
  } catch (err) {
    console.warn("Could not read disk cache:", err);
  }
  return { data: null, isFresh: false };
}

export function readDiskCache(): RMSMenuData | null {
  return getCacheStatus().data;
}

export function writeDiskCache(data: RMSMenuData) {
  memoryCache = data;
  memoryCacheUpdatedAt = Date.now();
  try {
    fs.writeFileSync(CACHE_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Ignore cache write errors
  }
}
