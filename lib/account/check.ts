import type { Messages } from "@/messages";

export type ErrorCode = keyof Messages["errors"];

/** An action that cannot be done. Its code is the name of a text in messages/, never a sentence. */
export class Refusal extends Error {
  constructor(
    readonly code: ErrorCode,
    readonly status = 400,
  ) {
    super(code);
  }
}

/** What a page sends cannot be trusted, so each value is checked again before it is used. */
export const refuseIf = (wrong: boolean, code: ErrorCode, status?: number) => {
  if (wrong) throw new Refusal(code, status);
};

export function text(value: unknown, max: number, canBeEmpty = false) {
  if (typeof value !== "string") throw new Refusal("input");
  const clean = value.trim();
  refuseIf((!clean && !canBeEmpty) || clean.length > max, "input");
  return clean;
}

export function oneOf<T extends string>(value: unknown, list: readonly T[]): T {
  if (!list.includes(value as T)) throw new Refusal("input");
  return value as T;
}

export function flag(value: unknown) {
  if (typeof value !== "boolean") throw new Refusal("input");
  return value;
}

/** An amount in dollars, rounded to the cent. */
export function dollars(value: unknown) {
  if (typeof value !== "number" || !Number.isFinite(value)) throw new Refusal("amount");
  const amount = Math.round(value * 100) / 100;
  refuseIf(amount <= 0 || amount > 1_000_000_000, "amount");
  return amount;
}

/** Finds what an action is about, or refuses it. */
export function find<T extends { id: string }>(list: T[], id: unknown): T {
  const found = list.find((item) => item.id === id);
  if (!found) throw new Refusal("missing", 404);
  return found;
}
