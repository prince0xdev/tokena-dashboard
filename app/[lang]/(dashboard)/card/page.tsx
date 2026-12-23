import { Cards } from "@/components/card/Cards";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("card");

export default function Page() {
  return (
    <Ready page="card">
      <Cards />
    </Ready>
  );
}
