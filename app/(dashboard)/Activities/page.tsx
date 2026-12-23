import type { Metadata } from "next";
import { Activities } from "@/components/activities/Activities";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = {
  title: "Activities",
  description: "Every payment, transfer and trade of the account.",
};

export default function Page() {
  return (
    <Ready>
      <Activities />
    </Ready>
  );
}
