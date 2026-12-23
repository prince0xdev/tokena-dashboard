import type { Metadata } from "next";
import { Cards } from "@/components/card/Cards";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = {
  title: "Card",
  description: "Payment cards, their limits and their security.",
};

export default function Page() {
  return (
    <Ready>
      <Cards />
    </Ready>
  );
}
