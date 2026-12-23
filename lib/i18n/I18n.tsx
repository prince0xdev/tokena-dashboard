"use client";

import { useState } from "react";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { I18nProvider } from "react-aria-components";
import type { Messages } from "@/messages";
import { NUMBERS, type Lang } from "./lang";

interface Props {
  lang: Lang;
  /** The texts of this language only: the browser does not receive the others. */
  texts: Messages;
  children: React.ReactNode;
}

function start(lang: Lang, texts: Messages) {
  const i18n = createInstance();
  i18n.init({
    lng: lang,
    resources: { [lang]: { translation: texts } },
    initAsync: false,
    // React already protects the page from the text it shows.
    interpolation: { escapeValue: false },
  });
  return i18n;
}

/** Gives the texts to every component, through useTranslation. */
export function I18n({ lang, texts, children }: Props) {
  const [i18n] = useState(() => start(lang, texts));
  return (
    <I18nextProvider i18n={i18n}>
      <I18nProvider locale={NUMBERS[lang]}>{children}</I18nProvider>
    </I18nextProvider>
  );
}
