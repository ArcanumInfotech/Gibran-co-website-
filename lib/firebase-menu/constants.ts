import { doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  DEFAULT_MENU_GROUPS,
  DEFAULT_MENU_SUBGROUPS,
  DEFAULT_MENU_ITEMS,
  buildCategoriesFromGroups,
  type MenuGroup,
  type MenuSubgroup,
  type MenuItem,
  type MenuCategoryData,
} from "@/lib/full-menu-data";

export interface MenuDataState {
  groups: MenuGroup[];
  subgroups: MenuSubgroup[];
  items: MenuItem[];
  categories: MenuCategoryData[];
  brand?: {
    id?: number | string;
    code?: string;
    name?: string;
    currency?: string;
    logo?: string | null;
  };
  outlet?: {
    id?: number | string | null;
    code?: string | null;
    name?: string | null;
    address?: string | null;
    phone?: string | null;
  };
}

export const MENU_DOC_REF = () => doc(db, "restaurant", "menu");
export const LOCAL_STORAGE_KEY = "rms_menu_live_v5";

export const LEGACY_DUMMY_NAMES = new Set([
  "pizza",
  "ndfndfn",
  "hummus bil lahme",
  "valrhona molten chocolate fondant",
  "herb-grilled chicken",
  "truffle infused labneh sphere",
  "confit de canard flatbread",
  "aged halva mille-feuille",
  "crispy calamari & saffron aioli",
  "za'atar crusted lamb ribs",
  "smoked eggplant mtbbal",
  "spiced chickpea & cauliflower dip",
  "wood-fired spiced halloumi",
  "charcoal sea bass sayadieh",
  "braised short rib tagine",
  "spiced date & pistachio cake",
  "warm cardamom knafeh",
  "orange blossom mouhalabieh",
  "beirut roastery v60",
]);

export const INITIAL_DEFAULT_STATE: MenuDataState = {
  groups: DEFAULT_MENU_GROUPS,
  subgroups: DEFAULT_MENU_SUBGROUPS,
  items: DEFAULT_MENU_ITEMS,
  categories: buildCategoriesFromGroups(
    DEFAULT_MENU_GROUPS,
    DEFAULT_MENU_SUBGROUPS,
    DEFAULT_MENU_ITEMS
  ),
  brand: {
    id: 1,
    code: "TFC001",
    name: "Taste Fried Chicken",
    currency: "AED",
    logo: null,
  },
  outlet: {
    id: 1,
    code: "LULU",
    name: "All Branches / Brand Default",
    address: null,
    phone: null,
  },
};
