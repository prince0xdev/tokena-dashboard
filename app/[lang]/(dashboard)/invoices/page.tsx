import { Invoices } from "@/components/invoices/Invoices";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("invoices");

export default function Page() {
  return (
    <Ready page="invoices">
      <Invoices />
    </Ready>
  );
}
