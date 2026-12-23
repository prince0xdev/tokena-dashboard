import { Activities } from "@/components/activities/Activities";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("activities");

export default function Page() {
  return (
    <Ready page="activities">
      <Activities />
    </Ready>
  );
}
