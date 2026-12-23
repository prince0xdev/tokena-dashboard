"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Deposit {
  /** Number of the payment at FedaPay. */
  id: string;
  dollars: number;
}

interface Pending {
  deposit: Deposit | null;
}

/** The deposit the visitor went to pay, remembered while they are on the FedaPay page. */
export const useDepositStore = create<Pending>()(
  persist((): Pending => ({ deposit: null }), { name: "tokena:deposit", version: 1 }),
);
