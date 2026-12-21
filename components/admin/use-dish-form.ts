"use client";

import { useState, useEffect } from "react";
import type { MenuItem, DietaryTag } from "@/lib/full-menu-data";
import { uploadDishImageToFirebase } from "@/lib/firebase-menu";
import { resolveDishDefaults, type DishFormModalProps } from "./dish-form-constants";
import { saveDishPayload } from "./dish-submit";

export function useDishForm({
  isOpen,
  onClose,
  onSaved,
  menuState,
  onQuickAddGroup,
  onQuickAddSubgroup,
  initialGroupId,
  initialSubgroupId,
  editItem = null,
}: DishFormModalProps) {
  const isEditing = !!editItem;
  const groups = menuState.groups;
  const subgroups = menuState.subgroups;

  const [groupId, setGroupId] = useState(initialGroupId || groups[0]?.id || "food");
  const [subgroupId, setSubgroupId] = useState(
    initialSubgroupId ||
      subgroups.find((s) => s.groupId === groupId)?.id ||
      subgroups[0]?.id ||
      "starters"
  );

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [badge, setBadge] = useState<string>("");
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag[]>([]);
  const [image, setImage] = useState("/assets/gallery/hummus-tahini-mezza.jpg");
  const [imageMode, setImageMode] = useState<"upload" | "presets" | "url">("upload");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [customImageUrl, setCustomImageUrl] = useState("");
  const [ingredientsInput, setIngredientsInput] = useState("");
  const [calories, setCalories] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [winePairing, setWinePairing] = useState("");

  const [showQuickGroupInput, setShowQuickGroupInput] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [showQuickSubgroupInput, setShowQuickSubgroupInput] = useState(false);
  const [newSubgroupName, setNewSubgroupName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const availableSubgroups = subgroups.filter((s) => s.groupId === groupId);

  useEffect(() => {
    const d = resolveDishDefaults(editItem, initialGroupId, initialSubgroupId, groups, subgroups);
    setName(d.name);
    setDescription(d.description);
    setPrice(d.price);
    setBadge(d.badge);
    setSelectedDietary(d.dietary);
    setImage(d.image);
    setCustomImageUrl(d.customImageUrl);
    setIngredientsInput(d.ingredientsInput);
    setCalories(d.calories);
    setPrepTime(d.prepTime);
    setWinePairing(d.winePairing);
    setGroupId(d.groupId);
    setSubgroupId(d.subgroupId);
    setErrorMessage("");
    setShowQuickGroupInput(false);
    setShowQuickSubgroupInput(false);
  }, [editItem, initialGroupId, initialSubgroupId, groups, subgroups, isOpen]);

  const handleGroupChange = (newGrpId: string) => {
    setGroupId(newGrpId);
    const matchingSubs = subgroups.filter((s) => s.groupId === newGrpId);
    setSubgroupId(matchingSubs.length > 0 ? matchingSubs[0].id : "");
  };

  const toggleDietary = (tag: DietaryTag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMessage("");
    try {
      const downloadUrl = await uploadDishImageToFirebase(file);
      setImage(downloadUrl);
      setCustomImageUrl(downloadUrl);
      setUploadedFileName(file.name);
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "Error processing photo");
    } finally {
      setUploading(false);
    }
  };

  const handleQuickAddGroup = async () => {
    if (!newGroupName.trim() || !onQuickAddGroup) return;
    try {
      const created = await onQuickAddGroup(newGroupName.trim());
      setGroupId(created.id);
      setNewGroupName("");
      setShowQuickGroupInput(false);
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "Error creating group");
    }
  };

  const handleQuickAddSubgroup = async () => {
    if (!newSubgroupName.trim() || !onQuickAddSubgroup) return;
    try {
      const created = await onQuickAddSubgroup(groupId, newSubgroupName.trim());
      setSubgroupId(created.id);
      setNewSubgroupName("");
      setShowQuickSubgroupInput(false);
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "Error creating subgroup");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!groupId) return setErrorMessage("Please select or create a Menu Group (e.g. Food, Beverages)");
    if (!subgroupId) return setErrorMessage("Please select or create a Subgroup (e.g. Starters, Main Courses)");
    if (!name.trim()) return setErrorMessage("Please enter a dish name");
    if (price === "" || isNaN(Number(price)) || Number(price) <= 0) {
      return setErrorMessage("Please enter a valid price (AED)");
    }
    if (!description.trim()) return setErrorMessage("Please enter a culinary description");

    setSubmitting(true);
    try {
      const saved = await saveDishPayload({
        isEditing,
        editItem,
        menuState,
        groups,
        subgroups,
        groupId,
        subgroupId,
        name,
        description,
        price: Number(price),
        badge,
        image,
        selectedDietary,
        ingredientsInput,
        calories,
        prepTime,
        winePairing,
      });
      onSaved(saved);
      onClose();
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "Error saving dish to Firebase");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    isEditing, groups, subgroups, availableSubgroups, groupId, subgroupId, setSubgroupId,
    name, setName, description, setDescription, price, setPrice, badge, setBadge,
    selectedDietary, image, setImage, imageMode, setImageMode, uploadedFileName,
    customImageUrl, setCustomImageUrl, ingredientsInput, setIngredientsInput,
    calories, setCalories, prepTime, setPrepTime, winePairing, setWinePairing,
    showQuickGroupInput, setShowQuickGroupInput, newGroupName, setNewGroupName,
    showQuickSubgroupInput, setShowQuickSubgroupInput, newSubgroupName, setNewSubgroupName,
    uploading, submitting, errorMessage, handleGroupChange, toggleDietary,
    handleFileUpload, handleQuickAddGroup, handleQuickAddSubgroup, handleSubmit,
  };
}
