import type { Lang } from "@/lib/i18n/lang";
import { en } from "./en";
import { fr } from "./fr";

export type Messages = typeof en;

/** French puts a space that never breaks before : ; ? ! % and inside its quotes. */
const typeset = (text: string) => text.replace(/ (?=[:;?!%»])/g, "\u00a0").replace(/« /g, "«\u00a0");

const walk = (value: unknown): unknown => {
  if (typeof value === "string") return typeset(value);
  if (Array.isArray(value)) return value.map(walk);
  return Object.fromEntries(Object.entries(value as object).map(([key, item]) => [key, walk(item)]));
};

const MESSAGES: Record<Lang, Messages> = { en, fr: walk(fr) as Messages };

/** Called on the server: the browser receives the texts of its language only. */
export const messagesOf = (lang: Lang) => MESSAGES[lang];
