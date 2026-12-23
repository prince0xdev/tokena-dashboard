"use client";

import { useEffect, useState } from "react";

const answers = new Map<string, unknown>();

/** Reads one of the site's own addresses. An answer is kept until the page is closed. */
export function useApi<T>(url: string | null) {
  const [result, setResult] = useState<{ url: string; data?: T; failed?: boolean }>();
  useEffect(() => {
    if (!url || answers.has(url)) return;
    const stop = new AbortController();
    fetch(url, { signal: stop.signal })
      .then((response) =>
        response.ok ? response.json() : Promise.reject(new Error(String(response.status))),
      )
      .then((data: T) => {
        answers.set(url, data);
        setResult({ url, data });
      })
      .catch(() => {
        if (!stop.signal.aborted) setResult({ url, failed: true });
      });
    return () => stop.abort();
  }, [url]);
  const data = url
    ? ((answers.get(url) as T | undefined) ?? (result?.url === url ? result.data : undefined))
    : undefined;
  return { data, failed: !data && result?.url === url && !!result?.failed };
}
