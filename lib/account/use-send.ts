"use client";

import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import type { Demo } from "@/lib/demo/demo";
import { getMember, getVisitor, setMember, setVisitor } from "@/lib/stores/account";
import { Refusal } from "./check";
import { commands, ROUTES, type Command, type Input } from "./commands";
import { request } from "./request";

/** These show at once and are saved behind. The others wait for the API, because money moves. */
const QUICK = new Set<Command>([
  "saveSettings",
  "editCard",
  "mark",
  "readNotice",
  "readNotices",
  "deleteNotice",
]);

let last: Promise<unknown> = Promise.resolve();
let waiting = 0;

/** Sends the actions one after the other. The answers in between are older than what is shown. */
async function save(name: Command, input: Record<string, unknown>) {
  const [method, path] = ROUTES[name];
  const address = path.replace(/\{(\w+)\}/g, (_, key: string) => encodeURIComponent(String(input[key])));
  waiting++;
  const answer = last.then(() => request<{ account: Demo }>(method, address, input));
  last = answer.catch(() => {});
  try {
    const { account } = await answer;
    if (waiting === 1 && getMember()) setMember(account);
  } finally {
    waiting--;
  }
}

/** Reads the account again. A session that is over brings the example account back. */
export async function refresh() {
  try {
    const { account } = await request<{ account: Demo }>("GET", "/api/account");
    if (waiting === 0 && getMember()) setMember(account);
  } catch (error) {
    if (error instanceof Refusal && error.code === "signedOut") setMember(null);
    throw error;
  }
}

/** Gives the function that does an action. It answers true when it is done, and shows why when it is not. */
export function useSend() {
  const { t } = useTranslation();
  return useCallback(
    async <C extends Command>(name: C, input: Input<C>): Promise<boolean> => {
      const run = (demo: Demo) => commands[name](demo, input as never);
      const member = getMember();
      try {
        if (!member) setVisitor(run(getVisitor()));
        else {
          if (QUICK.has(name)) setMember(run(member));
          await save(name, input as Record<string, unknown>);
        }
        return true;
      } catch (error) {
        toast.danger(t(`errors.${error instanceof Refusal ? error.code : "notSaved"}`));
        if (member) refresh().catch(() => {});
        return false;
      }
    },
    [t],
  );
}
