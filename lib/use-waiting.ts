"use client";

import { useCallback, useState } from "react";

/** An answer that comes sooner than this shows no loader, which would only blink. */
const SOON = 80;

/** Follows what an action gives back: true while it is a promise that is not finished. */
export function useWaiting() {
  const [isWaiting, setWaiting] = useState(false);
  const follow = useCallback((result: unknown) => {
    if (!(result instanceof Promise)) return;
    const timer = setTimeout(() => setWaiting(true), SOON);
    const end = () => {
      clearTimeout(timer);
      setWaiting(false);
    };
    result.then(end, end);
  }, []);
  return [isWaiting, follow] as const;
}
