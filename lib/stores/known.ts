"use client";

import { create } from "zustand";

const useKnownStore = create(() => ({ isKnown: false }));

export const setKnown = () => useKnownStore.setState({ isKnown: true });

/** False until the API has said who is here. Skeletons are shown until then, never someone else's account. */
export const useKnown = () => useKnownStore(({ isKnown }) => isKnown);
