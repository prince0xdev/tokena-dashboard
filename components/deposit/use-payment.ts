"use client";

import { useEffect, useState } from "react";
import { request } from "@/lib/account/request";
import type { Demo } from "@/lib/demo/demo";
import type { PaymentState } from "@/lib/fedapay";

const TRIES = 10;

interface Answer {
  state: PaymentState;
  account?: Demo;
}

/** Follows a payment until FedaPay accepts or refuses it, for 30 seconds at most. */
export function usePayment(id: string | undefined, onPaid: (account?: Demo) => void) {
  const [state, setState] = useState<PaymentState | "checking" | "error">("checking");
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (!id) return;
    let timer: ReturnType<typeof setTimeout>;
    let isGone = false;
    const check = async (left: number) => {
      const answer = await request<Answer>("POST", `/api/deposits/${id}`).catch(() => null);
      if (isGone) return;
      if (answer?.state === "waiting" && left > 0) {
        timer = setTimeout(() => check(left - 1), 3_000);
        return;
      }
      if (answer?.state === "paid") onPaid(answer.account);
      setState(answer?.state ?? "error");
    };
    check(TRIES);
    return () => {
      isGone = true;
      clearTimeout(timer);
    };
    // onPaid changes at each render, the payment is followed once per round.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, round]);

  const again = () => {
    setState("checking");
    setRound(round + 1);
  };
  return { state, again };
}
