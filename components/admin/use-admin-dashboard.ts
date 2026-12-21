"use client";

import { useState, useEffect, useMemo } from "react";
import {
  MenuItem,
  DEFAULT_MENU_GROUPS,
  DEFAULT_MENU_SUBGROUPS,
  buildCategoriesFromGroups,
} from "@/lib/full-menu-data";
import {
  getMenuFromFirebase,
  subscribeToFirebaseMenu,
  deleteDishFromFirebase,
  checkFirestoreConnection,
  type MenuDataState,
} from "@/lib/firebase-menu";
import { useAdminGroupActions } from "./use-admin-group-actions";
import { filterAdminDishes } from "./admin-dish-filters-helper";

export function useAdminDashboard() {
  const [menuState, setMenuState] = useState<MenuDataState>({
    groups: DEFAULT_MENU_GROUPS,
    subgroups: DEFAULT_MENU_SUBGROUPS,
    items: [],
    categories: buildCategoriesFromGroups(DEFAULT_MENU_GROUPS, DEFAULT_MENU_SUBGROUPS, []),
  });

  const [currentTab, setCurrentTab] = useState<"dishes" | "structure">("dishes");
  const [activeGroupFilter, setActiveGroupFilter] = useState<string>("all");
  const [activeSubgroupFilter, setActiveSubgroupFilter] = useState<string>("all");
  const [activeDietaryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  const [isAddDishModalOpen, setIsAddDishModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);

  const [firestoreStatus, setFirestoreStatus] = useState<{
    connected: boolean;
    projectId: string;
    error?: string;
  }>({ connected: true, projectId: "gibran-2f16c" });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const groupActions = useAdminGroupActions({
    menuState,
    setMenuState,
    setIsLoading,
    showToast,
  });

  useEffect(() => {
    const unsubscribe = subscribeToFirebaseMenu((updated) => setMenuState(updated));
    checkFirestoreConnection().then((res) => setFirestoreStatus(res));
    return () => unsubscribe();
  }, []);

  const refreshMenu = async () => {
    setIsLoading(true);
    try {
      const live = await getMenuFromFirebase();
      setMenuState(live);
      setFirestoreStatus(await checkFirestoreConnection());
      showToast("Menu synced with Firebase");
    } catch {
      showToast("Error refreshing menu from Firebase");
    } finally {
      setIsLoading(false);
    }
  };

  const syncRmsNow = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/menu");
      const json = await res.json();
      if (json.success && json.data) {
        setMenuState(json.data);
        showToast(`Refreshed ${json.data.items?.length || 0} live dishes from RMS`);
      } else {
        showToast("RMS returned no new data");
      }
    } catch {
      showToast("Failed to refresh from RMS");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const hasOpenModal =
      !!itemToDelete ||
      groupActions.isAddGroupModalOpen ||
      !!groupActions.editingGroup ||
      !!groupActions.groupToDelete ||
      groupActions.isAddSubgroupModalOpen ||
      !!groupActions.editingSubgroup ||
      !!groupActions.subgroupToDelete;
    if (!hasOpenModal) return;
    const prevBody = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBody;
    };
  }, [
    itemToDelete,
    groupActions.isAddGroupModalOpen,
    groupActions.editingGroup,
    groupActions.groupToDelete,
    groupActions.isAddSubgroupModalOpen,
    groupActions.editingSubgroup,
    groupActions.subgroupToDelete,
  ]);

  const subgroupsForActiveGroup = useMemo(() => {
    if (activeGroupFilter === "all") return menuState.subgroups;
    return menuState.subgroups.filter((s) => s.groupId === activeGroupFilter);
  }, [menuState.subgroups, activeGroupFilter]);

  useEffect(() => {
    if (activeGroupFilter !== "all") {
      const exists = menuState.subgroups.some(
        (s) => s.groupId === activeGroupFilter && s.id === activeSubgroupFilter
      );
      if (!exists && activeSubgroupFilter !== "all") setActiveSubgroupFilter("all");
    }
  }, [activeGroupFilter, menuState.subgroups, activeSubgroupFilter]);

  const filteredDishes = useMemo(
    () =>
      filterAdminDishes({
        items: menuState.items,
        activeGroupFilter,
        activeSubgroupFilter,
        activeDietaryFilter,
        searchQuery,
      }),
    [menuState.items, activeGroupFilter, activeSubgroupFilter, activeDietaryFilter, searchQuery]
  );

  const totalDishes = menuState.items.length;
  const avgPrice = useMemo(() => {
    if (totalDishes === 0) return 0;
    const sum = menuState.items.reduce((acc, d) => acc + (d.price || 0), 0);
    return Math.round((sum / totalDishes) * 10) / 10;
  }, [menuState.items, totalDishes]);

  const handleDeleteDishConfirm = async () => {
    if (!itemToDelete) return;
    setIsLoading(true);
    try {
      const res = await deleteDishFromFirebase(itemToDelete.id, menuState);
      if (res.success) {
        setMenuState(res.state);
        showToast(`"${itemToDelete.name}" deleted from menu`);
      }
    } catch {
      showToast("Error deleting dish");
    } finally {
      setItemToDelete(null);
      setIsLoading(false);
    }
  };

  return {
    menuState, currentTab, setCurrentTab, activeGroupFilter, setActiveGroupFilter,
    activeSubgroupFilter, setActiveSubgroupFilter, searchQuery, setSearchQuery,
    viewMode, setViewMode, isAddDishModalOpen, setIsAddDishModalOpen,
    editingItem, setEditingItem, itemToDelete, setItemToDelete,
    firestoreStatus, toastMessage, isLoading, showToast, refreshMenu, syncRmsNow,
    subgroupsForActiveGroup, filteredDishes, totalDishes,
    totalGroups: menuState.groups.length, totalSubgroups: menuState.subgroups.length,
    avgPrice, handleDeleteDishConfirm, ...groupActions,
  };
}
