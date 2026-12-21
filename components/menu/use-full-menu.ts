"use client";

import { useState, useEffect, useMemo } from "react";
import {
  addDishToSelection,
  updateDishQuantity,
  getSelectedDishes,
  SELECTION_UPDATED_EVENT,
  type SelectedDishItem,
} from "@/lib/table-selection";
import {
  DEFAULT_MENU_GROUPS,
  DEFAULT_MENU_SUBGROUPS,
  DEFAULT_MENU_ITEMS,
  FULL_MENU_CATEGORIES,
  type DietaryTag,
  type MenuItem,
  type MenuGroup,
  type MenuSubgroup,
} from "@/lib/full-menu-data";
import { subscribeToFirebaseMenu, type MenuDataState } from "@/lib/firebase-menu";

export function useFullMenuState() {
  const [menuState, setMenuState] = useState<MenuDataState>({
    groups: DEFAULT_MENU_GROUPS,
    subgroups: DEFAULT_MENU_SUBGROUPS,
    items: DEFAULT_MENU_ITEMS,
    categories: FULL_MENU_CATEGORIES,
  });

  const [activeGroupId, setActiveGroupId] = useState<string>("food");
  const [activeSubgroupId, setActiveSubgroupId] = useState<string>("all");
  const [openGroupIds, setOpenGroupIds] = useState<Record<string, boolean>>({
    food: true,
    beverages: true,
  });
  const [activeDietary, setActiveDietary] = useState<DietaryTag>("All");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedDishes, setSelectedDishes] = useState<SelectedDishItem[]>([]);

  useEffect(() => {
    setSelectedDishes(getSelectedDishes());
    const handleUpdate = () => setSelectedDishes(getSelectedDishes());
    window.addEventListener(SELECTION_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(SELECTION_UPDATED_EVENT, handleUpdate);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToFirebaseMenu((updated) => {
      if (updated && Array.isArray(updated.groups)) {
        setMenuState(updated);
      }
    });
    return () => unsubscribe();
  }, []);

  const toggleGroupOpen = (groupId: string) => {
    setOpenGroupIds((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const activeGroup = useMemo<MenuGroup>(() => {
    return (
      menuState.groups.find(
        (g) => g.id === activeGroupId || g.name.toLowerCase() === activeGroupId.toLowerCase()
      ) ||
      menuState.groups[0] ||
      DEFAULT_MENU_GROUPS[0]
    );
  }, [menuState.groups, activeGroupId]);

  const activeSubgroups = useMemo<MenuSubgroup[]>(() => {
    return menuState.subgroups
      .filter((s) => s.groupId === activeGroup?.id || s.groupId === String(activeGroup?.id))
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [menuState.subgroups, activeGroup]);

  const activeSubgroup = useMemo<MenuSubgroup | null>(() => {
    if (activeSubgroupId === "all") return null;
    return menuState.subgroups.find((s) => s.id === activeSubgroupId) || null;
  }, [menuState.subgroups, activeSubgroupId]);

  const filteredItems = useMemo(() => {
    const filtered = menuState.items.filter((item) => {
      if (
        item.groupId &&
        activeGroup &&
        item.groupId !== activeGroup.id &&
        item.groupName?.toLowerCase() !== activeGroup.name.toLowerCase()
      ) {
        return false;
      }
      if (activeSubgroupId !== "all" && item.subgroupId && item.subgroupId !== activeSubgroupId) {
        return false;
      }
      if (activeDietary !== "All") {
        if (!item.dietary || !item.dietary.includes(activeDietary)) return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      const orderA =
        a.dmOrder !== null && a.dmOrder !== undefined ? a.dmOrder : parseInt(a.id, 10) || 999;
      const orderB =
        b.dmOrder !== null && b.dmOrder !== undefined ? b.dmOrder : parseInt(b.id, 10) || 999;
      return orderA - orderB;
    });
  }, [menuState.items, activeGroup, activeSubgroupId, activeDietary]);

  const bannerImage = useMemo(() => {
    const subLower = (activeSubgroup?.name || activeSubgroupId || "").toLowerCase();
    const grpLower = (activeGroup?.name || activeGroup?.id || "").toLowerCase();

    if (subLower.includes("burger") || subLower.includes("chicken") || grpLower.includes("food")) {
      return "/images/dish-chicken.jpg";
    }
    if (subLower.includes("dessert") || subLower.includes("chocolate") || grpLower.includes("dessert")) {
      return "/assets/gallery/baklava-ashta.jpg";
    }
    if (subLower.includes("drink") || subLower.includes("coffee") || grpLower.includes("beverage")) {
      return "/assets/gallery/principal-dining-hall.jpg";
    }
    return "/images/dish-chicken.jpg";
  }, [activeSubgroupId, activeSubgroup, activeGroup]);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 3200);
  };

  const handleAddToSelection = (dish: MenuItem) => {
    const updated = addDishToSelection({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      category: dish.subgroupName || dish.groupName,
      imageUrl: dish.image,
    });
    setSelectedDishes(updated);
    const item = updated.find(
      (i) => (dish.id && i.id === dish.id) || i.name.toLowerCase() === dish.name.toLowerCase()
    );
    const qty = item ? item.quantity : 1;
    showToast(`Added "${dish.name}" to table selection (${qty} in table)`);
  };

  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setSelectedDishes(updateDishQuantity(dishId, delta));
  };

  return {
    menuState,
    activeGroupId,
    setActiveGroupId,
    activeSubgroupId,
    setActiveSubgroupId,
    openGroupIds,
    setOpenGroupIds,
    toggleGroupOpen,
    activeDietary,
    setActiveDietary,
    activeGroup,
    activeSubgroups,
    activeSubgroup,
    filteredItems,
    bannerImage,
    toastMessage,
    selectedDishes,
    handleAddToSelection,
    handleUpdateQuantity,
  };
}
