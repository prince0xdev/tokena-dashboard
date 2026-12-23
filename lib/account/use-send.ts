"use client";

import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import type { Demo } from "@/lib/demo/demo";
import { renewPlan } from "@/lib/demo/plan";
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

const addressOf = (demo: Demo | null) => demo?.wallet?.address;

/**
 * Reads the account of the session cookie, which alone decides who is signed in. A session that is over
 * brings the example account back.
 */
export async function refresh() {
  const before = addressOf(getMember());
  const { account } = await request<{ account: Demo | null }>("GET", "/api/account");
  // Someone signed in or out while this was asked: the answer is about the past.
  if (addressOf(getMember()) !== before || waiting > 0) return;
  setMember(account);
  if (!account) setVisitor(renewPlan(getVisitor()));
  if (before && !account) throw new Refusal("signedOut", 401);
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
