import type { Metadata } from "next";
import { Reports } from "@/components/reports/Reports";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = {
  title: "Reports",
  description: "Balance, income and spending over time.",
};

export default function Page() {
  return (
    <Ready>
      <Reports />
    </Ready>
  );
}
