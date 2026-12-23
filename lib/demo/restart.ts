import { ACCOUNT } from "@/data/account";
import type { Demo } from "./types";

/** The account as it was on the first day. A connected wallet and its owner stay. */
export const restart = ({ wallet, profile }: Demo): Demo => ({
  ...ACCOUNT,
  profile: wallet?.email ? profile : ACCOUNT.profile,
  wallet: wallet && { ...wallet, ...(wallet.email && { guest: ACCOUNT.profile }) },
});
