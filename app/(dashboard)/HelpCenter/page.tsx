import type { Metadata } from "next";
import { HelpCenter } from "@/components/help/HelpCenter";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = {
  title: "Help Center",
  description: "Answers and messages to the support team.",
};

export default function Page() {
  return (
    <Ready>
      <HelpCenter />
    </Ready>
  );
}
