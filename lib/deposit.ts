"use client";

import { useStored } from "@/lib/storage";

export interface Deposit {
  /** Number of the payment at FedaPay. */
  id: string;
  dollars: number;
}

/** The deposit the visitor went to pay, remembered while they are on the FedaPay page. */
export const useDeposit = () => useStored<Deposit | null>("tokena:deposit", null);
