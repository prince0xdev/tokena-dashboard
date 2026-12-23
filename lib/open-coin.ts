"use client";

import { useCallback, useSyncExternalStore } from "react";

/** The open coin is written in the address (?coin=bitcoin), so it can be shared and closed with Back. */
export function useOpenCoin() {
  const id = useSyncExternalStore(
    (listener) => {
      window.addEventListener("popstate", listener);
      return () => window.removeEventListener("popstate", listener);
    },
    () => new URLSearchParams(location.search).get("coin"),
    () => null,
  );
  const open = useCallback((next: string | null) => {
    if (next) history.pushState(null, "", `?coin=${encodeURIComponent(next)}`);
    else history.replaceState(null, "", location.pathname);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);
  return [id, open] as const;
}
