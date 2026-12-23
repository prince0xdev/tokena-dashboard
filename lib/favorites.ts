"use client";

import { useCallback } from "react";
import { toggle as change } from "@/lib/demo/actions";
import { useStored } from "@/lib/storage";

const NONE: string[] = [];

export function useFavorites() {
  const [favorites, set] = useStored("tokena:favorites", NONE);
  const toggle = useCallback((id: string) => set((list) => change(list, id)), [set]);
  return { favorites, toggle };
}
