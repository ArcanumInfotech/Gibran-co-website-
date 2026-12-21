"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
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
import {
  filterAndSortMenuDishes,
  resolveMenuBannerImage,
  matchMenuCategoryParam,
} from "./menu-filters-helper";

export function useMenuContentState(initialMenuState?: MenuDataState | null) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const dishParam = searchParams.get("dish");

  const [menuState, setMenuState] = useState<MenuDataState>(() => {
    if (initialMenuState && initialMenuState.items && initialMenuState.items.length > 0) {
      return initialMenuState;
    }
    return {
      groups: DEFAULT_MENU_GROUPS,
      subgroups: DEFAULT_MENU_SUBGROUPS,
      items: DEFAULT_MENU_ITEMS,
      categories: FULL_MENU_CATEGORIES,
    };
  });

  const [activeGroupId, setActiveGroupId] = useState<string>(() => {
    if (initialMenuState?.groups && initialMenuState.groups.length > 0) {
      return initialMenuState.groups[0].id;
    }
    return "86";
  });
  const [activeSubgroupId, setActiveSubgroupId] = useState<string>("all");
  const [openGroupIds, setOpenGroupIds] = useState<Record<string, boolean>>({
    "86": true, food: true, "87": true, beverages: true, "88": true, desserts: true,
  });

  const [activeDietary, setActiveDietary] = useState<DietaryTag>("All");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedDishes, setSelectedDishes] = useState<SelectedDishItem[]>([]);
  const [isMobileSidebarExpanded, setIsMobileSidebarExpanded] = useState(false);

  useEffect(() => {
    setSelectedDishes(getSelectedDishes());
    const handleUpdate = () => setSelectedDishes(getSelectedDishes());
    window.addEventListener(SELECTION_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(SELECTION_UPDATED_EVENT, handleUpdate);
  }, []);

  useEffect(() => {
    fetch("/api/menu")
      .then((r) => r.json())
      .then((json) => {
        if (json.success && json.data && Array.isArray(json.data.groups) && json.data.groups.length > 0) {
          setMenuState(json.data);
          setActiveGroupId((curr) => {
            const exists = json.data.groups.some(
              (g: MenuGroup) => g.id === curr || g.name.toLowerCase() === curr.toLowerCase()
            );
            return exists ? curr : json.data.groups[0].id;
          });
        }
      })
      .catch((err) => console.warn("Client menu fetch notice:", err));
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToFirebaseMenu((updated) => {
      if (updated && Array.isArray(updated.groups) && updated.items && updated.items.length > 0) {
        setMenuState(updated);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!categoryParam) return;
    const match = matchMenuCategoryParam(categoryParam, menuState.groups, menuState.subgroups);
    if (match) {
      setActiveGroupId(match.groupId);
      setActiveSubgroupId(match.subgroupId);
      setOpenGroupIds((prev) => ({ ...prev, [match.groupId]: true }));
    }
  }, [categoryParam, menuState.groups, menuState.subgroups]);

  useEffect(() => {
    if (dishParam && menuState.items.length > 0) {
      const targetDish = menuState.items.find(
        (item) => item.id.toLowerCase() === dishParam.toLowerCase()
      );
      if (targetDish) setSelectedDish(targetDish);
    }
  }, [dishParam, menuState.items]);

  const toggleGroupOpen = (groupId: string) => {
    setOpenGroupIds((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const handleSelectSubgroup = (groupId: string, subgroupId: string) => {
    setActiveGroupId(groupId);
    setActiveSubgroupId(subgroupId);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setIsMobileSidebarExpanded(false);
      setTimeout(() => {
        document.getElementById("menu-category-banner")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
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
    return menuState.subgroups.filter(
      (s) => s.groupId === activeGroup?.id || (s.groupId && s.groupId === String(activeGroup?.id))
    );
  }, [menuState.subgroups, activeGroup]);

  const activeSubgroup = useMemo<MenuSubgroup | null>(() => {
    if (activeSubgroupId === "all") return null;
    return menuState.subgroups.find((s) => s.id === activeSubgroupId) || null;
  }, [menuState.subgroups, activeSubgroupId]);

  const displayedDishes = useMemo(
    () =>
      filterAndSortMenuDishes({
        items: menuState.items,
        activeGroup,
        activeSubgroupId,
        activeDietary,
      }),
    [menuState.items, activeGroup, activeSubgroupId, activeDietary]
  );

  const bannerImage = useMemo(
    () => resolveMenuBannerImage({ activeSubgroup, activeSubgroupId, activeGroup }),
    [activeSubgroupId, activeSubgroup, activeGroup]
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage((curr) => (curr === message ? null : curr)), 2800);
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
    const item = updated.find((i) => (dish.id && i.id === dish.id) || i.name.toLowerCase() === dish.name.toLowerCase());
    showToast(`Added "${dish.name}" to table selection (${item ? item.quantity : 1} in table)`);
  };

  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setSelectedDishes(updateDishQuantity(dishId, delta));
  };

  return {
    menuState, activeGroupId, setActiveGroupId, activeSubgroupId, setActiveSubgroupId,
    openGroupIds, setOpenGroupIds, toggleGroupOpen, handleSelectSubgroup,
    activeDietary, setActiveDietary, selectedDish, setSelectedDish, toastMessage,
    selectedDishes, isMobileSidebarExpanded, setIsMobileSidebarExpanded,
    activeGroup, activeSubgroups, activeSubgroup, displayedDishes, bannerImage,
    handleAddToSelection, handleUpdateQuantity,
  };
}
