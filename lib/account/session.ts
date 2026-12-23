"use client";

import type { Demo } from "@/lib/demo/demo";
import type { Lang } from "@/lib/i18n/lang";
import { getMember, setMember } from "@/lib/stores/account";
import type { Currency } from "@/lib/types";
import { request } from "./request";

interface Person {
  address: string;
  token: string;
  name: string;
  email: string;
  lang: Lang;
  currency: Currency;
}

export const isMember = (address: string) =>
  getMember()?.wallet?.address.toLowerCase() === address.toLowerCase();

/** Opens the account of a person, and creates it the first time. */
export async function openSession(person: Person) {
  const { account } = await request<{ account: Demo }>("POST", "/api/session", person);
  setMember(account);
  return account;
}

export async function closeSession() {
  await request("DELETE", "/api/session");
  setMember(null);
}
