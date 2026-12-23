"use client";

import { createContext, useContext } from "react";
import { I18nProvider } from "react-aria-components";
import type { Messages } from "@/messages";
import { LANG_COOKIE, NUMBERS, type Lang } from "./lang";

interface Text {
  lang: Lang;
  /** Every text of the site in the visitor's language. */
  t: Messages;
}

const TextContext = createContext<Text | null>(null);

export function TextProvider({ children, ...text }: Text & { children: React.ReactNode }) {
  return (
    <TextContext value={text}>
      <I18nProvider locale={NUMBERS[text.lang]}>{children}</I18nProvider>
    </TextContext>
  );
}

export function useText() {
  const text = useContext(TextContext);
  if (!text) throw new Error("useText needs a TextProvider");
  return text;
}

/** Remembers the language for a year, and asks the server for the page again. */
export function changeLang(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
  window.location.reload();
}
