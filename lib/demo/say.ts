"use client";

import { useCallback } from "react";
import { useMoney } from "@/lib/currency";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import type { Messages } from "@/messages";
import type { Notice } from "./types";

/**
 * A text kept in the example account. Words typed by the visitor stay as they are. The others are kept
 * as the name of a text in messages/, so that they follow the language. A number is an amount in dollars.
 */
export type Say = string | { key: keyof Messages["demo"]; values?: Values };
export type Values = Record<string, Say | number>;

/** Returns functions that write the texts of the account in the visitor's language and currency. */
export function useSay() {
  const { t } = useText();
  const money = useMoney();
  const say = useCallback(
    function say(text: Say | number): string {
      if (typeof text === "number") return money(text);
      if (typeof text === "string") return text;
      return fill(t.demo[text.key], sayAll(text.values, say));
    },
    [t, money],
  );
  const sayNotice = useCallback(
    ({ note, values }: Pick<Notice, "note" | "values">) => {
      const { title, text } = t.notices[note];
      return { title, text: fill(text, sayAll(values, say)) };
    },
    [t, say],
  );
  return { say, sayNotice };
}

const sayAll = (values: Values = {}, say: (text: Say | number) => string) =>
  Object.fromEntries(Object.entries(values).map(([name, value]) => [name, say(value)]));
