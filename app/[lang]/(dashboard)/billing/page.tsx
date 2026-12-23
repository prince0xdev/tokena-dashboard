import { Billing } from "@/components/billing/Billing";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("billing");

export default function Page() {
  return (
    <Ready page="billing">
      <Billing />
    </Ready>
  );
}
