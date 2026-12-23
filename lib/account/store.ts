"use client";

import { ACCOUNT } from "@/data/account";
import type { Demo } from "@/lib/demo/demo";
import { readStored, useStored, writeStored } from "@/lib/storage";

/** The example account of a visitor. Change the number in the key when its shape changes. */
const VISITOR = "tokena:account-4";
/** A copy of the account of the member who is signed in, to show it before the API answers. */
const MEMBER = "tokena:member";

export const getVisitor = () => readStored(VISITOR, ACCOUNT);
export const setVisitor = (demo: Demo) => writeStored(VISITOR, demo);
export const getMember = () => readStored<Demo | null>(MEMBER, null);
export const setMember = (demo: Demo | null) => writeStored(MEMBER, demo);

/** The account to show: the one of the member who is signed in, else the example. */
export function useAccount(): Demo {
  const [visitor] = useStored(VISITOR, ACCOUNT);
  const [member] = useStored<Demo | null>(MEMBER, null);
  return member ?? visitor;
}
