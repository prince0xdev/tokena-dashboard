"use client";

import { useTranslation } from "react-i18next";
import { asLang, withoutLang, type Lang } from "./lang";

export const useLang = () => asLang(useTranslation().i18n.language);

/** Opens the same page at /fr or /en: proxy.ts then remembers the language for a year. */
export function changeLang(lang: Lang) {
  const { pathname, search, hash } = window.location;
  window.location.replace(`/${lang}${withoutLang(pathname)}${search}${hash}`);
}
