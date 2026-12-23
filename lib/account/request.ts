"use client";

import { Refusal, type ErrorCode } from "./check";

/** Calls the API of the site. A failure always has a code, even when nothing answers. */
export async function request<T>(method: string, path: string, body?: object): Promise<T> {
  const response = await fetch(path, {
    method,
    headers: body && { "content-type": "application/json" },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  }).catch(() => null);
  if (!response) throw new Refusal("network", 0);
  const answer = (await response.json().catch(() => null)) as (T & { error?: ErrorCode }) | null;
  if (!response.ok || !answer) throw new Refusal(answer?.error ?? "notSaved", response.status);
  return answer;
}
