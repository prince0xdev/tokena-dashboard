"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ACCOUNT } from "@/data/account";
import type { Demo } from "@/lib/demo/demo";
import { followTabs } from "./persist";
import { usePreferences } from "./preferences";

interface Accounts {
  /** The example account of a visitor. */
  visitor: Demo;
  /** A copy of the account of the member who is signed in, to show it before the API answers. */
  member: Demo | null;
}

/** Change the version when the shape of an account changes: the old copies are then forgotten. */
export const useAccountStore = create<Accounts>()(
  persist((): Accounts => ({ visitor: ACCOUNT, member: null }), { name: "tokena:account", version: 1 }),
);
followTabs(useAccountStore);

const { getState, setState } = useAccountStore;

export const getMember = () => getState().member;
/** The visitor uses the currency of the device, even after someone else has signed out. */
export const getVisitor = (): Demo => ({ ...getState().visitor, ...usePreferences.getState() });

export function setMember(member: Demo | null) {
  if (member) usePreferences.setState({ currency: member.currency });
  setState({ member });
}
export function setVisitor(visitor: Demo) {
  usePreferences.setState({ currency: visitor.currency });
  setState({ visitor });
}

/** The account to show: the one of the member who is signed in, else the example. */
export const useAccount = () => useAccountStore(({ member, visitor }) => member ?? visitor);
