import { HelpCenter } from "@/components/help/HelpCenter";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("help");

export default function Page() {
  return (
    <Ready page="help">
      <HelpCenter />
    </Ready>
  );
}
