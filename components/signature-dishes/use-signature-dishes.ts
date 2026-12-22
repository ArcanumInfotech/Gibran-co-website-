"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { subscribeToFirebaseMenu, type MenuDataState } from "@/lib/firebase-menu";

export function useSignatureDishesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(4);
  const [menuState, setMenuState] = useState<MenuDataState | null>(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToFirebaseMenu((updated) => {
      if (updated && Array.isArray(updated.groups)) {
        setMenuState(updated);
      }
    });
    return () => unsubscribe();
  }, []);

  const displayDishes = useMemo(() => {
    if (!menuState || !menuState.items || menuState.items.length === 0) {
      return [];
    }
    const currency = menuState.brand?.currency || "AED";
    const signatureOnly = menuState.items.filter(
      (it) =>
        it.isSignature === true ||
        it.badge?.toUpperCase().includes("SIGNATURE") ||
        it.categoryName?.toLowerCase().includes("signature") ||
        it.subgroupName?.toLowerCase().includes("signature") ||
        it.name.toLowerCase().includes("signature")
    );

    const sorted = [...signatureOnly].sort((a, b) => {
      const orderA =
        a.dmOrder !== null && a.dmOrder !== undefined ? a.dmOrder : parseInt(a.id, 10) || 999;
      const orderB =
        b.dmOrder !== null && b.dmOrder !== undefined ? b.dmOrder : parseInt(b.id, 10) || 999;
      return orderA - orderB;
    });

    return sorted.map((it) => ({
      id: it.id,
      name: it.name,
      description: it.description || `Freshly prepared ${it.name} made to order.`,
      price: `${currency} ${Number(it.price).toFixed(2)}`,
      image: it.image || "",
      tag: "Signature",
    }));
  }, [menuState]);

  useEffect(() => {
    const compute = () => {
      const width = window.innerWidth;
      setPerView(width < 640 ? 1 : width < 1024 ? 2 : 4);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  const maxIndex = Math.max(0, displayDishes.length - perView);

  const scrollToCard = useCallback(
    (next: number) => {
      const clamped = Math.min(maxIndex, Math.max(0, next));
      setIndex(clamped);
      const track = trackRef.current;
      if (!track) return;
      const card = track.children[clamped] as HTMLElement | undefined;
      if (!card) return;
      const paddingLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
      track.scrollTo({
        left: Math.max(0, card.offsetLeft - paddingLeft),
        behavior: "smooth",
      });
    },
    [maxIndex]
  );

  useEffect(() => {
    if (!isAutoPlay || isHovered || maxIndex <= 0) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setIndex((curr) => {
        const next = curr >= maxIndex ? 0 : curr + 1;
        const track = trackRef.current;
        if (track) {
          const card = track.children[next] as HTMLElement | undefined;
          if (card) {
            const paddingLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
            track.scrollTo({
              left: Math.max(0, card.offsetLeft - paddingLeft),
              behavior: "smooth",
            });
          }
        }
        return next;
      });
    }, 3800);

    return () => clearInterval(interval);
  }, [isAutoPlay, isHovered, maxIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let timer: ReturnType<typeof setTimeout>;
    const handleScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const paddingLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
        const scrollLeft = track.scrollLeft;
        const cards = Array.from(track.children) as HTMLElement[];
        if (cards.length === 0) return;

        let closest = 0;
        let minDiff = Infinity;
        cards.forEach((c, i) => {
          const target = c.offsetLeft - paddingLeft;
          const diff = Math.abs(scrollLeft - target);
          if (diff < minDiff) {
            minDiff = diff;
            closest = i;
          }
        });
        setIndex(Math.min(maxIndex, Math.max(0, closest)));
      }, 60);
    };
    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      track.removeEventListener("scroll", handleScroll);
    };
  }, [maxIndex]);

  return {
    trackRef,
    index,
    maxIndex,
    displayDishes,
    isAutoPlay,
    setIsAutoPlay,
    setIsHovered,
    scrollToCard,
  };
}
