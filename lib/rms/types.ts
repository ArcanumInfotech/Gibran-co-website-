import type { MenuCategoryData, MenuGroup, MenuItem, MenuSubgroup } from "@/lib/full-menu-data";

export interface MenuDataState {
  groups: MenuGroup[];
  subgroups: MenuSubgroup[];
  items: MenuItem[];
  categories: MenuCategoryData[];
  brand?: {
    id: number;
    code: string;
    name: string;
    currency: string;
    logo: string | null;
  };
}

export interface RMSDietary {
  isVeg: boolean;
  isVegan: boolean;
  isHalal: boolean;
  isSpicy: boolean;
}

export interface RMSItem {
  id: number;
  code: string;
  barcode: string | null;
  name: string;
  nameLocal: string | null;
  description: string | null;
  descriptionLocal: string | null;
  price: number;
  cookingTime: number;
  categoryId: number | null;
  categoryName: string | null;
  dmOrder: number | null;
  groupId: number;
  groupName: string;
  subgroupId: number;
  subgroupName: string;
  image: string | null;
  images: string[];
  dietary: RMSDietary;
  isAvailable: boolean;
}

export interface RMSCategory {
  id: number;
  code: string;
  name: string;
  nameLocal: string | null;
  description: string | null;
  descLocal: string | null;
  order: number;
  image: string | null;
  items: RMSItem[];
}

export interface RMSMenuData {
  brand: {
    id: number;
    code: string;
    name: string;
    currency: string;
    logo: string | null;
  };
  outlet: {
    id: number | null;
    code: string | null;
    name: string | null;
    address: string | null;
    phone: string | null;
  };
  categories: RMSCategory[];
  groups?: Array<{
    id: number;
    code: string;
    name: string;
    nameLocal: string | null;
    order: number;
    subgroups?: Array<{
      id: number;
      code: string;
      name: string;
      order: number;
      itemCount?: number;
    }>;
  }>;
}

export interface RMSProductsParams {
  groupId?: string | number;
  subgroupId?: string | number;
  categoryId?: string | number;
  dietary?: "veg" | "non_veg" | "vegan" | "halal" | "spicy";
  signature?: boolean;
  q?: string;
  page?: number;
  limit?: number;
}

export interface RMSProductsResponse {
  success: boolean;
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  data: RMSItem[];
}
