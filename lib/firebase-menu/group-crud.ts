import { type MenuGroup, type MenuSubgroup } from "@/lib/full-menu-data";
import { type MenuDataState } from "./constants";
import { syncMenuState } from "./storage";

export async function addGroupToFirebase(
  name: string,
  currentState: MenuDataState,
  description?: string
): Promise<{ success: boolean; group: MenuGroup; state: MenuDataState }> {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const id = slug || `group-${Date.now().toString().slice(-4)}`;

  const newGroup: MenuGroup = {
    id,
    name: name.trim(),
    description: description?.trim() || "",
    order: currentState.groups.length + 1,
  };

  const updatedGroups = [...currentState.groups.filter((g) => g.id !== id), newGroup];
  const nextState: MenuDataState = {
    ...currentState,
    groups: updatedGroups,
  };

  await syncMenuState(nextState);
  return { success: true, group: newGroup, state: nextState };
}

export async function updateGroupInFirebase(
  groupId: string,
  updates: Partial<MenuGroup>,
  currentState: MenuDataState
): Promise<{ success: boolean; state: MenuDataState }> {
  const updatedGroups = currentState.groups.map((g) =>
    g.id === groupId ? { ...g, ...updates } : g
  );

  const nextState: MenuDataState = {
    ...currentState,
    groups: updatedGroups,
  };

  await syncMenuState(nextState);
  return { success: true, state: nextState };
}

export async function deleteGroupFromFirebase(
  groupId: string,
  currentState: MenuDataState
): Promise<{ success: boolean; state: MenuDataState }> {
  const updatedGroups = currentState.groups.filter((g) => g.id !== groupId);
  const updatedSubgroups = currentState.subgroups.filter((s) => s.groupId !== groupId);
  const updatedItems = currentState.items.filter((it) => it.groupId !== groupId);

  const nextState: MenuDataState = {
    ...currentState,
    groups: updatedGroups,
    subgroups: updatedSubgroups,
    items: updatedItems,
  };

  await syncMenuState(nextState);
  return { success: true, state: nextState };
}

export async function addSubgroupToFirebase(
  groupId: string,
  name: string,
  currentState: MenuDataState,
  description?: string
): Promise<{ success: boolean; subgroup: MenuSubgroup; state: MenuDataState }> {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const id = slug || `subgroup-${Date.now().toString().slice(-4)}`;

  const newSubgroup: MenuSubgroup = {
    id,
    groupId,
    name: name.trim(),
    description: description?.trim() || "",
    order: currentState.subgroups.filter((s) => s.groupId === groupId).length + 1,
  };

  const updatedSubgroups = [...currentState.subgroups.filter((s) => s.id !== id), newSubgroup];
  const nextState: MenuDataState = {
    ...currentState,
    subgroups: updatedSubgroups,
  };

  await syncMenuState(nextState);
  return { success: true, subgroup: newSubgroup, state: nextState };
}

export async function updateSubgroupInFirebase(
  subgroupId: string,
  updates: Partial<MenuSubgroup>,
  currentState: MenuDataState
): Promise<{ success: boolean; state: MenuDataState }> {
  const updatedSubgroups = currentState.subgroups.map((s) =>
    s.id === subgroupId ? { ...s, ...updates } : s
  );

  const nextState: MenuDataState = {
    ...currentState,
    subgroups: updatedSubgroups,
  };

  await syncMenuState(nextState);
  return { success: true, state: nextState };
}

export async function deleteSubgroupFromFirebase(
  subgroupId: string,
  currentState: MenuDataState
): Promise<{ success: boolean; state: MenuDataState }> {
  const updatedSubgroups = currentState.subgroups.filter((s) => s.id !== subgroupId);
  const updatedItems = currentState.items.filter((it) => it.subgroupId !== subgroupId);

  const nextState: MenuDataState = {
    ...currentState,
    subgroups: updatedSubgroups,
    items: updatedItems,
  };

  await syncMenuState(nextState);
  return { success: true, state: nextState };
}
