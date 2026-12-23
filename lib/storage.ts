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

export function readStored<T>(key: string, fallback: T): T {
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

export function writeStored<T>(key: string, value: T) {
  const text = JSON.stringify(value);
  try {
    localStorage.setItem(key, text);
  } catch {
    return;
  }
  cache.set(key, { text, value });
  listeners.forEach((listener) => listener());
}

/** Like useState, but remembered. The server and the first render use `fallback`, which must be a constant. */
export function useStored<T>(key: string, fallback: T) {
  const value = useSyncExternalStore(
    subscribe,
    () => readStored(key, fallback),
    () => fallback,
  );
  const set = useCallback(
    (change: (previous: T) => T) => writeStored(key, change(readStored(key, fallback))),
    [key, fallback],
  );
  return [value, set] as const;
}

const noSubscription = () => () => {};
/** False on the server and during the first render, then true. */
export const useMounted = () =>
  useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
