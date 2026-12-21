"use client";

import { useEffect, useMemo, useState } from "react";
import { menuCategories } from "@/lib/data";
import { subscribeToFirebaseMenu, type MenuDataState } from "@/lib/firebase-menu";

export interface TastePreviewItem {
  id?: string;
  name: string;
  note: string;
  price: string;
  dmOrder?: number;
}

export interface TastePreviewCategory {
  id: string;
  label: string;
  intro: string;
  order?: number;
  items: TastePreviewItem[];
}

export function useTasteMenuPreview() {
  const [active, setActive] = useState(0);
  const [menuState, setMenuState] = useState<MenuDataState | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToFirebaseMenu((updated) => {
      if (updated && Array.isArray(updated.groups)) {
        setMenuState(updated);
      }
    });
    return () => unsubscribe();
  }, []);

  const dynamicCategories = useMemo<TastePreviewCategory[]>(() => {
    if (!menuState || !menuState.items || menuState.items.length === 0) {
      return menuCategories.map((cat) => ({
        id: cat.id,
        label: cat.label,
        intro: cat.intro,
        items: cat.items.map((it) => ({
          name: it.name,
          note: it.note,
          price: it.price,
        })),
      }));
    }

    const currency = menuState.brand?.currency || "AED";
    const cats: (TastePreviewCategory & { order: number })[] = [];

    const sortedSubgroups = [...menuState.subgroups].sort(
      (a, b) => (a.order || 0) - (b.order || 0)
    );

    sortedSubgroups.forEach((sub) => {
      const subItems = menuState.items
        .filter((it) => {
          if (it.subgroupId) return it.subgroupId === sub.id;
          const firstSub = menuState.subgroups.find((s) => s.groupId === it.groupId);
          return firstSub?.id === sub.id;
        })
        .sort((a, b) => {
          const orderA =
            a.dmOrder !== null && a.dmOrder !== undefined ? a.dmOrder : parseInt(a.id, 10) || 999;
          const orderB =
            b.dmOrder !== null && b.dmOrder !== undefined ? b.dmOrder : parseInt(b.id, 10) || 999;
          return orderA - orderB;
        });

      if (subItems.length > 0) {
        const parentGroup = menuState.groups.find((g) => g.id === sub.groupId);
        const groupOrder = parentGroup ? parentGroup.order * 10 : 0;
        cats.push({
          id: sub.id,
          label: sub.name,
          order: groupOrder + (sub.order || 0),
          intro: sub.description || `Curated selections from our ${sub.name.toLowerCase()}.`,
          items: subItems.map((it) => {
            const badges: string[] = [];
            if (it.rawDietary?.isSpicy) badges.push("Spicy");
            if (it.rawDietary?.isVeg) badges.push("Vegetarian");
            if (it.rawDietary?.isHalal) badges.push("Halal");
            const note = it.description || badges.join(" • ") || "";

            return {
              id: it.id,
              name: it.name,
              note,
              price: `${currency} ${Number(it.price).toFixed(2)}`,
              dmOrder: it.dmOrder ?? undefined,
            };
          }),
        });
      }
    });

    cats.sort((a, b) => a.order - b.order);

    if (cats.length === 0 && menuState.items.length > 0) {
      cats.push({
        id: "all",
        label: "Curated Menu",
        order: 1,
        intro: "Fresh, seasonal creations from our kitchen.",
        items: menuState.items.map((it) => ({
          id: it.id,
          name: it.name,
          note: it.description || it.groupName || "",
          price: `${currency} ${Number(it.price).toFixed(2)}`,
        })),
      });
    }

    return cats;
  }, [menuState]);

  const activeIndex = Math.min(active, Math.max(0, dynamicCategories.length - 1));
  const category = dynamicCategories[activeIndex] || dynamicCategories[0];

  return {
    activeIndex,
    setActive,
    dynamicCategories,
    category,
  };
}
