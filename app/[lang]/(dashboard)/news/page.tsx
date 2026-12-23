import { News } from "@/components/news/News";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("news");

export default function Page() {
  return (
    <Ready page="news">
      <News />
    </Ready>
  );
}
