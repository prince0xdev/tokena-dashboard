"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Currency } from "@/lib/types";
import { followTabs } from "./persist";

interface Preferences {
  currency: Currency;
}

/**
 * What the person chose on this device. It stays after they sign in or out. The language is not here but in
 * a cookie, because the server needs it to send the page in the right language.
 */
export const usePreferences = create<Preferences>()(
  persist((): Preferences => ({ currency: "USD" }), { name: "tokena:preferences" }),
);
followTabs(usePreferences);

export const useCurrency = () => usePreferences(({ currency }) => currency);
