import fs from "fs";
import path from "path";
import type { RMSMenuData } from "./types";

const DEFAULT_API_URL = "https://arclocpc.tail9812b0.ts.net/api/v1/external";
const DEFAULT_API_KEY =
  "rms_ext_eyJjb21wYW55SWQiOjY0LCJkaXZpc2lvbklkIjpudWxsLCJjb21wYW55Q29kZSI6IlRGQzAwMSIsIm5hbWUiOiJPZmZpY2lhbCBXZWJzaXRlIiwic2NvcGUiOiJjYXRhbG9nOnJlYWQiLCJjcmVhdGVkQXQiOjE3OTU0MjU5ODE4NzJ9.NTiogfhQa4TY4hLStwgyfyoe51v8xMTbCi72IF_y65o";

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
let memoryCache: RMSMenuData | null = null;

export function readDiskCache(): RMSMenuData | null {
  try {
    if (fs.existsSync(CACHE_FILE_PATH)) {
      const raw = fs.readFileSync(CACHE_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.categories)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("Could not read disk cache:", err);
  }
  return memoryCache;
}

export function writeDiskCache(data: RMSMenuData) {
  memoryCache = data;
  try {
    fs.writeFileSync(CACHE_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Ignore cache write errors
  }
}
