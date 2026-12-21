import { grillsGalleryItems } from "./gallery/grills";
import { mezzaGalleryItems } from "./gallery/mezza";
import { saladsAndWrapsGalleryItems } from "./gallery/salads-wraps";
import { dessertsGalleryItems } from "./gallery/desserts";

export { galleryCategories, type GalleryItem } from "./gallery/types";
export { exhibitionReelItems, guestSocialStream } from "./gallery/desserts";

export const galleryItems = [
  ...grillsGalleryItems,
  ...mezzaGalleryItems,
  ...saladsAndWrapsGalleryItems,
  ...dessertsGalleryItems,
];
