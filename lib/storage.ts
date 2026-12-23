"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Values kept in the visitor's browser. Nothing is sent to a server. */

const listeners = new Set<() => void>();
const cache = new Map<string, { text: string | null; value: unknown }>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Also follows changes made in another tab.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function read<T>(key: string, fallback: T): T {
  let text: string | null = null;
  try {
    text = localStorage.getItem(key);
  } catch {
    // Storage can be blocked: the site then works without remembering anything.
  }
  const known = cache.get(key);
  if (known && known.text === text) return known.value as T;
  let value = fallback;
  try {
    if (text) value = JSON.parse(text) as T;
  } catch {
    // A damaged value is replaced on the next change.
  }
  cache.set(key, { text, value });
  return value;
}

/** Like useState, but remembered. The server and the first render use `fallback`, which must be a constant. */
export function useStored<T>(key: string, fallback: T) {
  const value = useSyncExternalStore(subscribe, () => read(key, fallback), () => fallback);
  const set = useCallback(
    (change: (previous: T) => T) => {
      const next = change(read(key, fallback));
      const text = JSON.stringify(next);
      try {
        localStorage.setItem(key, text);
      } catch {
        return;
      }
      cache.set(key, { text, value: next });
      listeners.forEach((listener) => listener());
    },
    [key, fallback],
  );
  return [value, set] as const;
}

const NO_FAVORITES: string[] = [];
export function useFavorites() {
  const [favorites, set] = useStored("tokena:favorites", NO_FAVORITES);
  const toggle = useCallback((id: string) => set((list) => (list.includes(id) ? list.filter((other) => other !== id) : [...list, id])), [set]);
  return { favorites, toggle };
}

/** How much of each coin the visitor owns. */
export type Holdings = Record<string, number>;
const NO_HOLDINGS: Holdings = {};
export const useHoldings = () => useStored("tokena:holdings", NO_HOLDINGS);

const noSubscription = () => () => {};
/** False on the server and during the first render, then true. */
export const useMounted = () => useSyncExternalStore(noSubscription, () => true, () => false);
