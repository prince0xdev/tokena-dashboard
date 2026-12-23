import type { Lang } from "./lang";

/** Puts values in a text: fill("Hello {name}", { name: "Ada" }). */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (hole, name: string) => String(values[name] ?? hole));

/** Chooses between "1 activity" and "2 activities". French says zero in the singular. */
export const count = (number: number, { one, many }: { one: string; many: string }, lang: Lang) =>
  fill(number === 1 || (number === 0 && lang === "fr") ? one : many, { count: number });
