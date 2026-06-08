"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type FavoriteType = "course" | "cifra";

interface FavoriteItem {
  type: FavoriteType;
  id: string;
}

const FAVORITES_KEY = "curso-mestre-favorites";

function serialize(type: FavoriteType, id: string) {
  return `${type}:${id}`;
}

function readFavorites() {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(FAVORITES_KEY);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as FavoriteItem[];
  } catch {
    window.localStorage.removeItem(FAVORITES_KEY);
    return [];
  }
}

function writeFavorites(items: FavoriteItem[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
}

export function useFavorites() {
  const [items, setItems] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    setItems(readFavorites());
  }, []);

  const keys = useMemo(() => new Set(items.map((item) => serialize(item.type, item.id))), [items]);

  const isFavorite = useCallback(
    (type: FavoriteType, id: string) => keys.has(serialize(type, id)),
    [keys]
  );

  const toggleFavorite = useCallback((type: FavoriteType, id: string) => {
    setItems((current) => {
      const key = serialize(type, id);
      const exists = current.some((item) => serialize(item.type, item.id) === key);
      const next = exists ? current.filter((item) => serialize(item.type, item.id) !== key) : [...current, { type, id }];
      writeFavorites(next);
      return next;
    });
  }, []);

  return { items, isFavorite, toggleFavorite };
}
