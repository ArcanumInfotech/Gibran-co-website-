"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RMSItem } from "@/lib/rms/types";

export function useSignatureDishesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(4);
  const [signatureItems, setSignatureItems] = useState<RMSItem[]>([]);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/signature-dishes", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (active && json.success && Array.isArray(json.data)) {
          setSignatureItems(json.data);
        }
      })
      .catch((err) => console.warn("Signature dishes fetch notice:", err));
    return () => {
      active = false;
    };
  }, []);

  const displayDishes = useMemo(() => {
    if (!signatureItems || signatureItems.length === 0) {
      return [];
    }

    const sorted = [...signatureItems].sort((a, b) => {
      const orderA = a.dmOrder !== null && a.dmOrder !== undefined ? a.dmOrder : a.id || 999;
      const orderB = b.dmOrder !== null && b.dmOrder !== undefined ? b.dmOrder : b.id || 999;
      return orderA - orderB;
    });

    return sorted.map((it) => ({
      id: String(it.id),
      name: it.name,
      description: it.description || "",
      price: `AED ${Number(it.price).toFixed(2)}`,
      image: it.image || it.images?.[0] || "",
      tag: "Signature",
    }));
  }, [signatureItems]);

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
