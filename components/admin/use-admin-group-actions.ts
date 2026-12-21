"use client";

import { useState } from "react";
import type { MenuGroup, MenuSubgroup } from "@/lib/full-menu-data";
import {
  addGroupToFirebase,
  updateGroupInFirebase,
  deleteGroupFromFirebase,
  addSubgroupToFirebase,
  updateSubgroupInFirebase,
  deleteSubgroupFromFirebase,
  type MenuDataState,
} from "@/lib/firebase-menu";

export function useAdminGroupActions({
  menuState,
  setMenuState,
  setIsLoading,
  showToast,
}: {
  menuState: MenuDataState;
  setMenuState: (s: MenuDataState) => void;
  setIsLoading: (v: boolean) => void;
  showToast: (msg: string) => void;
}) {
  const [isAddGroupModalOpen, setIsAddGroupModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<MenuGroup | null>(null);
  const [groupToDelete, setGroupToDelete] = useState<MenuGroup | null>(null);
  const [groupFormName, setGroupFormName] = useState("");
  const [groupFormDesc, setGroupFormDesc] = useState("");

  const [isAddSubgroupModalOpen, setIsAddSubgroupModalOpen] = useState(false);
  const [targetGroupIdForSubgroup, setTargetGroupIdForSubgroup] = useState<string>("");
  const [editingSubgroup, setEditingSubgroup] = useState<MenuSubgroup | null>(null);
  const [subgroupToDelete, setSubgroupToDelete] = useState<MenuSubgroup | null>(null);
  const [subgroupFormName, setSubgroupFormName] = useState("");
  const [subgroupFormDesc, setSubgroupFormDesc] = useState("");

  const handleSaveGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupFormName.trim()) return;
    setIsLoading(true);
    try {
      const res = editingGroup
        ? await updateGroupInFirebase(
            editingGroup.id,
            { name: groupFormName.trim(), description: groupFormDesc.trim() },
            menuState
          )
        : await addGroupToFirebase(groupFormName.trim(), menuState, groupFormDesc.trim());
      if (res.success) {
        setMenuState(res.state);
        showToast(editingGroup ? `Group "${groupFormName}" updated` : `Group "${groupFormName}" created`);
      }
      setIsAddGroupModalOpen(false);
      setEditingGroup(null);
      setGroupFormName("");
      setGroupFormDesc("");
    } catch {
      showToast("Error saving group");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteGroupConfirm = async () => {
    if (!groupToDelete) return;
    setIsLoading(true);
    try {
      const res = await deleteGroupFromFirebase(groupToDelete.id, menuState);
      if (res.success) {
        setMenuState(res.state);
        showToast(`Group "${groupToDelete.name}" and its contents removed`);
      }
    } catch {
      showToast("Error deleting group");
    } finally {
      setGroupToDelete(null);
      setIsLoading(false);
    }
  };

  const handleSaveSubgroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subgroupFormName.trim() || !targetGroupIdForSubgroup) return;
    setIsLoading(true);
    try {
      const res = editingSubgroup
        ? await updateSubgroupInFirebase(
            editingSubgroup.id,
            {
              name: subgroupFormName.trim(),
              description: subgroupFormDesc.trim(),
              groupId: targetGroupIdForSubgroup,
            },
            menuState
          )
        : await addSubgroupToFirebase(
            targetGroupIdForSubgroup,
            subgroupFormName.trim(),
            menuState,
            subgroupFormDesc.trim()
          );
      if (res.success) {
        setMenuState(res.state);
        showToast(
          editingSubgroup
            ? `Subgroup "${subgroupFormName}" updated`
            : `Subgroup "${subgroupFormName}" created`
        );
      }
      setIsAddSubgroupModalOpen(false);
      setEditingSubgroup(null);
      setSubgroupFormName("");
      setSubgroupFormDesc("");
    } catch {
      showToast("Error saving subgroup");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteSubgroupConfirm = async () => {
    if (!subgroupToDelete) return;
    setIsLoading(true);
    try {
      const res = await deleteSubgroupFromFirebase(subgroupToDelete.id, menuState);
      if (res.success) {
        setMenuState(res.state);
        showToast(`Subgroup "${subgroupToDelete.name}" and its dishes removed`);
      }
    } catch {
      showToast("Error deleting subgroup");
    } finally {
      setSubgroupToDelete(null);
      setIsLoading(false);
    }
  };

  const handleQuickAddGroup = async (name: string) => {
    const res = await addGroupToFirebase(name, menuState);
    setMenuState(res.state);
    return res.group;
  };

  const handleQuickAddSubgroup = async (grpId: string, name: string) => {
    const res = await addSubgroupToFirebase(grpId, name, menuState);
    setMenuState(res.state);
    return res.subgroup;
  };

  return {
    isAddGroupModalOpen,
    setIsAddGroupModalOpen,
    editingGroup,
    setEditingGroup,
    groupToDelete,
    setGroupToDelete,
    groupFormName,
    setGroupFormName,
    groupFormDesc,
    setGroupFormDesc,
    isAddSubgroupModalOpen,
    setIsAddSubgroupModalOpen,
    targetGroupIdForSubgroup,
    setTargetGroupIdForSubgroup,
    editingSubgroup,
    setEditingSubgroup,
    subgroupToDelete,
    setSubgroupToDelete,
    subgroupFormName,
    setSubgroupFormName,
    subgroupFormDesc,
    setSubgroupFormDesc,
    handleSaveGroup,
    handleDeleteGroupConfirm,
    handleSaveSubgroup,
    handleDeleteSubgroupConfirm,
    handleQuickAddGroup,
    handleQuickAddSubgroup,
  };
}
