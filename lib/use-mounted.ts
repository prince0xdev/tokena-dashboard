"use client";

import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};

/** False on the server and during the first render, then true. */
export const useMounted = () =>
  useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
