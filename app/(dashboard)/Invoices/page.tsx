import type { Metadata } from "next";
import { Invoices } from "@/components/invoices/Invoices";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = {
  title: "Invoices",
  description: "Invoices to pay and invoices sent to clients.",
};

export default function Page() {
  return (
    <Ready>
      <Invoices />
    </Ready>
  );
}
