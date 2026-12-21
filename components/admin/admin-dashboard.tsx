"use client";

import { DishFormModal } from "@/components/admin/dish-form-modal";
import { useAdminDashboard } from "./use-admin-dashboard";
import { AdminHeaderAndKpis } from "./admin-header-and-kpis";
import { AdminDishesFilters } from "./admin-dishes-filters";
import { AdminDishesGrid } from "./admin-dishes-grid";
import { AdminDishesTable } from "./admin-dishes-table";
import { AdminStructureTab } from "./admin-structure-tab";
import { AdminGroupModals } from "./admin-group-modals";
import { AdminAllModalsToastAndDeletes } from "./admin-delete-modals";

export function AdminDashboard({}: { initialCategories?: unknown }) {
  const dash = useAdminDashboard();

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#1C241B]">
      <AdminHeaderAndKpis
        firestoreStatus={dash.firestoreStatus}
        isLoading={dash.isLoading}
        totalDishes={dash.totalDishes}
        totalGroups={dash.totalGroups}
        totalSubgroups={dash.totalSubgroups}
        avgPrice={dash.avgPrice}
        currentTab={dash.currentTab}
        onSetTab={dash.setCurrentTab}
        onAddDish={() => {
          dash.setEditingItem(null);
          dash.setIsAddDishModalOpen(true);
        }}
        onSyncRms={dash.syncRmsNow}
        onRefreshFirebase={dash.refreshMenu}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 space-y-6 sm:space-y-8">
        {dash.currentTab === "dishes" && (
          <div className="space-y-6">
            <AdminDishesFilters
              menuState={dash.menuState}
              subgroupsForActiveGroup={dash.subgroupsForActiveGroup}
              totalDishes={dash.totalDishes}
              searchQuery={dash.searchQuery}
              setSearchQuery={dash.setSearchQuery}
              viewMode={dash.viewMode}
              setViewMode={dash.setViewMode}
              activeGroupFilter={dash.activeGroupFilter}
              setActiveGroupFilter={dash.setActiveGroupFilter}
              activeSubgroupFilter={dash.activeSubgroupFilter}
              setActiveSubgroupFilter={dash.setActiveSubgroupFilter}
              onAddDish={() => {
                dash.setEditingItem(null);
                dash.setIsAddDishModalOpen(true);
              }}
            />

            {dash.filteredDishes.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-[#D5C9B3] bg-white p-12 text-center">
                <span className="text-4xl block mb-3">🍽️</span>
                <h3 className="font-serif text-xl font-normal text-[#1C241B]">
                  {dash.searchQuery ||
                  dash.activeGroupFilter !== "all" ||
                  dash.activeSubgroupFilter !== "all"
                    ? "No dishes match current filters"
                    : "No Dishes in Menu Yet"}
                </h3>
                <p className="mt-1 text-xs text-[#7A8374] max-w-md mx-auto leading-relaxed">
                  {dash.searchQuery
                    ? "Try clearing your search query or reset group filters."
                    : "Your menu is completely clean. Click below to add your first authentic culinary creation."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    dash.setEditingItem(null);
                    dash.setIsAddDishModalOpen(true);
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1C241B] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md hover:bg-[#2F3A2C]"
                >
                  <span>+ Add Your First Dish</span>
                </button>
              </div>
            ) : dash.viewMode === "grid" ? (
              <AdminDishesGrid
                dishes={dash.filteredDishes}
                onEdit={(dish) => {
                  dash.setEditingItem(dish);
                  dash.setIsAddDishModalOpen(true);
                }}
                onDelete={dash.setItemToDelete}
              />
            ) : (
              <AdminDishesTable
                dishes={dash.filteredDishes}
                onEdit={(dish) => {
                  dash.setEditingItem(dish);
                  dash.setIsAddDishModalOpen(true);
                }}
                onDelete={dash.setItemToDelete}
              />
            )}
          </div>
        )}

        {dash.currentTab === "structure" && (
          <AdminStructureTab
            menuState={dash.menuState}
            onAddNewGroup={() => {
              dash.setEditingGroup(null);
              dash.setGroupFormName("");
              dash.setGroupFormDesc("");
              dash.setIsAddGroupModalOpen(true);
            }}
            onEditGroup={(group) => {
              dash.setEditingGroup(group);
              dash.setGroupFormName(group.name);
              dash.setGroupFormDesc(group.description || "");
              dash.setIsAddGroupModalOpen(true);
            }}
            onDeleteGroup={dash.setGroupToDelete}
            onAddSubgroup={(groupId) => {
              dash.setTargetGroupIdForSubgroup(groupId);
              dash.setEditingSubgroup(null);
              dash.setSubgroupFormName("");
              dash.setSubgroupFormDesc("");
              dash.setIsAddSubgroupModalOpen(true);
            }}
            onEditSubgroup={(groupId, sub) => {
              dash.setTargetGroupIdForSubgroup(groupId);
              dash.setEditingSubgroup(sub);
              dash.setSubgroupFormName(sub.name);
              dash.setSubgroupFormDesc(sub.description || "");
              dash.setIsAddSubgroupModalOpen(true);
            }}
            onDeleteSubgroup={dash.setSubgroupToDelete}
            onViewSubgroupDishes={(groupId, subId) => {
              dash.setActiveGroupFilter(groupId);
              dash.setActiveSubgroupFilter(subId);
              dash.setCurrentTab("dishes");
            }}
          />
        )}
      </main>

      <DishFormModal
        isOpen={dash.isAddDishModalOpen || !!dash.editingItem}
        onClose={() => {
          dash.setIsAddDishModalOpen(false);
          dash.setEditingItem(null);
        }}
        onSaved={(item) => {
          dash.showToast(`"${item.name}" saved successfully to Firebase!`);
          dash.refreshMenu();
        }}
        menuState={dash.menuState}
        onQuickAddGroup={dash.handleQuickAddGroup}
        onQuickAddSubgroup={dash.handleQuickAddSubgroup}
        initialGroupId={dash.activeGroupFilter !== "all" ? dash.activeGroupFilter : undefined}
        initialSubgroupId={dash.activeSubgroupFilter !== "all" ? dash.activeSubgroupFilter : undefined}
        editItem={dash.editingItem}
      />

      <AdminGroupModals
        isLoading={dash.isLoading}
        groups={dash.menuState.groups}
        isAddGroupModalOpen={dash.isAddGroupModalOpen}
        setIsAddGroupModalOpen={dash.setIsAddGroupModalOpen}
        editingGroup={dash.editingGroup}
        groupFormName={dash.groupFormName}
        setGroupFormName={dash.setGroupFormName}
        groupFormDesc={dash.groupFormDesc}
        setGroupFormDesc={dash.setGroupFormDesc}
        onSaveGroup={dash.handleSaveGroup}
        isAddSubgroupModalOpen={dash.isAddSubgroupModalOpen}
        setIsAddSubgroupModalOpen={dash.setIsAddSubgroupModalOpen}
        editingSubgroup={dash.editingSubgroup}
        targetGroupIdForSubgroup={dash.targetGroupIdForSubgroup}
        setTargetGroupIdForSubgroup={dash.setTargetGroupIdForSubgroup}
        subgroupFormName={dash.subgroupFormName}
        setSubgroupFormName={dash.setSubgroupFormName}
        subgroupFormDesc={dash.subgroupFormDesc}
        setSubgroupFormDesc={dash.setSubgroupFormDesc}
        onSaveSubgroup={dash.handleSaveSubgroup}
      />

      <AdminAllModalsToastAndDeletes
        itemToDelete={dash.itemToDelete}
        groupToDelete={dash.groupToDelete}
        subgroupToDelete={dash.subgroupToDelete}
        toastMessage={dash.toastMessage}
        onCancelItem={() => dash.setItemToDelete(null)}
        onConfirmItem={dash.handleDeleteDishConfirm}
        onCancelGroup={() => dash.setGroupToDelete(null)}
        onConfirmGroup={dash.handleDeleteGroupConfirm}
        onCancelSubgroup={() => dash.setSubgroupToDelete(null)}
        onConfirmSubgroup={dash.handleDeleteSubgroupConfirm}
      />
    </div>
  );
}
