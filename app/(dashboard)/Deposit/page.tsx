import type { Metadata } from "next";
import { DepositResult } from "@/components/deposit/DepositResult";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = { title: "Deposit", robots: { index: false } };

/** Where FedaPay sends the visitor after the payment. */
export default function Page() {
  return (
    <Ready>
      <DepositResult />
    </Ready>
  );
}
