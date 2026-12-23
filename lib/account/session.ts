"use client";

import type { Demo } from "@/lib/demo/demo";
import type { Lang } from "@/lib/i18n/lang";
import { request } from "./request";
import { getMember, setMember } from "./store";

interface Person {
  address: string;
  token: string;
  name: string;
  email: string;
  lang: Lang;
}

export const isMember = (address: string) =>
  getMember()?.wallet?.address.toLowerCase() === address.toLowerCase();

/** Opens the account of a person, and creates it the first time. */
export async function openSession({ token, name, email, lang }: Person) {
  const { account } = await request<{ account: Demo }>("POST", "/api/session", { token, name, email, lang });
  setMember(account);
  return account;
}

export async function closeSession() {
  await request("DELETE", "/api/session");
  setMember(null);
}
