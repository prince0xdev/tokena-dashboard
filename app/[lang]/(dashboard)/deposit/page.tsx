import { DepositResult } from "@/components/deposit/DepositResult";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("deposit", { robots: { index: false } });

/** Where FedaPay sends the visitor after the payment. */
export default function Page() {
  return (
    <Ready page="deposit">
      <DepositResult />
    </Ready>
  );
}
