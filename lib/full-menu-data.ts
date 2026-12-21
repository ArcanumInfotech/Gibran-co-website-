import {
  DEFAULT_MENU_GROUPS,
  DEFAULT_MENU_SUBGROUPS,
  buildCategoriesFromGroups,
} from "./menu-data/groups";
import { DEFAULT_MENU_ITEMS } from "./menu-data/items";
import type { MenuCategoryData } from "./menu-data/types";

export type {
  DietaryTag,
  MenuGroup,
  MenuSubgroup,
  MenuItem,
  MenuCategoryData,
} from "./menu-data/types";

export {
  DEFAULT_MENU_GROUPS,
  DEFAULT_MENU_SUBGROUPS,
  buildCategoriesFromGroups,
} from "./menu-data/groups";
export { DEFAULT_MENU_ITEMS } from "./menu-data/items";

export const FULL_MENU_CATEGORIES: MenuCategoryData[] = buildCategoriesFromGroups(
  DEFAULT_MENU_GROUPS,
  DEFAULT_MENU_SUBGROUPS,
  DEFAULT_MENU_ITEMS
);
