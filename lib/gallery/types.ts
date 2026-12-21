export interface GalleryItem {
  id: string;
  src: string;
  headline: string;
  category: "mezza" | "salads" | "grills" | "wraps" | "desserts";
  categoryLabel: string;
  desc: string;
  meta: string;
  badge?: string;
  frame?: string;
  price?: string;
  tags?: string[];
  specs?: string;
  location?: string;
  aperture?: string;
  isVideo?: boolean;
  videoSrc?: string;
  duration?: string;
}

export const galleryCategories = [
  { id: "all", label: "All", count: 39 },
  { id: "mezza", label: "Mezza & Bakery", count: 12 },
  { id: "salads", label: "Salads & Breakfast", count: 6 },
  { id: "grills", label: "Grills & Platters", count: 9 },
  { id: "wraps", label: "Wraps & Burgers", count: 5 },
  { id: "desserts", label: "Desserts & Sweets", count: 7 },
] as const;
