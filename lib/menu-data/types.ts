export type DietaryTag =
  | "All"
  | "Vegetarian"
  | "Non-Vegetarian"
  | "Gluten-Free"
  | "Chef's Selection"
  | "Halal"
  | "Spicy"
  | "Vegan";

export type MenuGroup = {
  id: string;
  code?: string;
  name: string;
  nameLocal?: string | null;
  description?: string;
  descLocal?: string | null;
  order: number;
};

export type MenuSubgroup = {
  id: string;
  groupId: string;
  code?: string;
  name: string;
  nameLocal?: string | null;
  description?: string;
  order: number;
  itemCount?: number;
};

export type MenuItem = {
  id: string;
  code?: string;
  name: string;
  nameLocal?: string | null;
  description: string;
  descriptionLocal?: string | null;
  price: number;
  currency?: string;
  cookingTime?: number;
  categoryId?: string | null;
  categoryName?: string | null;
  dmOrder?: number | null;
  groupId: string;
  groupName: string;
  subgroupId: string;
  subgroupName: string;
  badge?: "VEGETARIAN" | "POPULAR" | "CHEF'S PICK" | "HOUSE FAVOURITE" | "SPICY" | "SIGNATURE" | string;
  isSignature?: boolean;
  tag?: string;
  image: string;
  images?: string[];
  dietary: DietaryTag[];
  rawDietary?: {
    isVeg: boolean;
    isVegan: boolean;
    isHalal: boolean;
    isSpicy: boolean;
  };
  calories?: string;
  prepTime?: string;
  winePairing?: string;
  ingredients?: string[];
  isAvailable?: boolean;
  createdAt?: number;
};

export type MenuCategoryData = {
  id: string;
  code?: string;
  label: string;
  nameLocal?: string | null;
  icon: "signatures" | "starters" | "mains" | "pasta" | "pizza" | "salads" | "desserts" | "beverages";
  count: number;
  order: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  collectionBadge: string;
  bannerImage: string;
  items: MenuItem[];
};
