"use client";

import { useCallback } from "react";
import type { Lang } from "@/lib/i18n/lang";
import { changeLang } from "@/lib/i18n/use-lang";
import { getMember } from "@/lib/stores/account";
import { useSend } from "./use-send";

/** Changes the language here, and on the other devices of a member. */
export function useChangeLang() {
  const send = useSend();
  return useCallback(
    async (lang: Lang) => {
      if (getMember()) await send("saveSettings", { lang });
      changeLang(lang);
      // The page is about to be replaced: what was pressed keeps its loader until then.
      await new Promise(() => {});
    },
    [send],
  );
}
