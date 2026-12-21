"use client";

import Image from "next/image";
import { PRESET_FOOD_PHOTOS } from "./dish-form-constants";

export function DishPhotoPicker({
  image,
  setImage,
  imageMode,
  setImageMode,
  uploadedFileName,
  customImageUrl,
  setCustomImageUrl,
  uploading,
  onFileUpload,
}: {
  image: string;
  setImage: (url: string) => void;
  imageMode: "upload" | "presets" | "url";
  setImageMode: (m: "upload" | "presets" | "url") => void;
  uploadedFileName: string;
  customImageUrl: string;
  setCustomImageUrl: (url: string) => void;
  uploading: boolean;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#4A5446]">
          Dish Photography *
        </label>
        <div className="flex gap-2 text-xs">
          {(["upload", "presets", "url"] as const).map((mode, idx) => (
            <span key={mode} className="inline-flex items-center gap-2">
              {idx > 0 && <span className="text-[#D5C9B3]">|</span>}
              <button
                type="button"
                onClick={() => setImageMode(mode)}
                className={`font-medium transition-colors ${
                  imageMode === mode
                    ? "text-[#1C241B] underline font-bold"
                    : "text-[#7A8374] hover:text-[#1C241B]"
                }`}
              >
                {mode === "upload" ? "Upload Photo" : mode === "presets" ? "Lebanese Presets" : "Image URL"}
              </button>
            </span>
          ))}
        </div>
      </div>

      {imageMode === "upload" ? (
        <div className="rounded-xl border-2 border-dashed border-[#D5C9B3] bg-white p-5 text-center transition-colors hover:border-[#1C241B]">
          <input
            type="file"
            accept="image/*"
            id="dish-file-upload-input"
            onChange={onFileUpload}
            className="hidden"
          />
          <label
            htmlFor="dish-file-upload-input"
            className="cursor-pointer inline-flex flex-col items-center gap-1.5 text-xs text-[#5A6355]"
          >
            <span className="text-2xl">📸</span>
            <span className="font-semibold text-[#1C241B]">
              {uploading
                ? "Converting to Base64..."
                : uploadedFileName
                ? `✓ ${uploadedFileName} (Click to change)`
                : "Click to upload dish photo"}
            </span>
            <span className="text-[10px] text-[#868E81]">
              Client-side Base64 conversion (PNG, JPG, WEBP). Optimized for instant loading.
            </span>
          </label>
        </div>
      ) : imageMode === "presets" ? (
        <div className="rounded-xl border border-[#D5C9B3] bg-[#FAF7F0]/60 p-3">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A8374] block mb-2">
            Select an authentic Lebanese culinary photo:
          </span>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-1">
            {PRESET_FOOD_PHOTOS.map((preset) => {
              const isSelected = image === preset.url;
              return (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => {
                    setImage(preset.url);
                    setCustomImageUrl(preset.url);
                  }}
                  className={`group relative flex flex-col items-center overflow-hidden rounded-lg border text-left transition-all ${
                    isSelected
                      ? "border-[#1C241B] ring-2 ring-[#1C241B]/30"
                      : "border-[#ECE5D6] hover:border-[#1C241B]"
                  }`}
                >
                  <div className="relative h-14 w-full bg-[#ECE5D6]">
                    <Image src={preset.url} alt={preset.label} fill unoptimized className="object-cover" />
                    {isSelected && (
                      <div className="absolute inset-0 bg-[#1C241B]/30 flex items-center justify-center text-white text-xs font-bold">
                        ✓
                      </div>
                    )}
                  </div>
                  <span className="w-full bg-white px-1.5 py-1 text-[9px] font-medium text-[#1C241B] truncate text-center">
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div>
          <input
            type="url"
            placeholder="https://images.unsplash.com/... or /images/..."
            value={customImageUrl}
            onChange={(e) => {
              setCustomImageUrl(e.target.value);
              if (e.target.value.trim()) setImage(e.target.value.trim());
            }}
            className="w-full rounded-xl border border-[#D5C9B3] bg-white px-4 py-2.5 text-xs text-[#1C241B] focus:border-[#6d7835] focus:outline-none"
          />
        </div>
      )}
    </div>
  );
}
