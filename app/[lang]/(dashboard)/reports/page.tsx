import { Reports } from "@/components/reports/Reports";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("reports");

export default function Page() {
  return (
    <Ready page="reports">
      <Reports />
    </Ready>
  );
}
