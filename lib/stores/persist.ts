import type { StoreApi } from "zustand";
import type { PersistOptions } from "zustand/middleware";

interface Persisted<T> extends StoreApi<T> {
  persist: { rehydrate: () => Promise<void> | void; getOptions: () => Partial<PersistOptions<T>> };
}

/** The same store in the other tabs of the browser follows each change. */
export function followTabs<T>(store: Persisted<T>) {
  if (typeof window === "undefined") return;
  window.addEventListener("storage", ({ key }) => {
    if (key === store.persist.getOptions().name) store.persist.rehydrate();
  });
}
