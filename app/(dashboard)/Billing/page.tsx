import type { Metadata } from "next";
import { Billing } from "@/components/billing/Billing";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = { title: "Billing", description: "The plan and how it is paid." };

export default function Page() {
  return (
    <Ready>
      <Billing />
    </Ready>
  );
}
