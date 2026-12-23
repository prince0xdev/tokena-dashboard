import type { Metadata } from "next";
import { News } from "@/components/news/News";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = { title: "News", description: "Short guides to understand crypto." };

export default function Page() {
  return (
    <Ready>
      <News />
    </Ready>
  );
}
