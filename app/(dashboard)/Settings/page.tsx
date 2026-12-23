import type { Metadata } from "next";
import { Settings } from "@/components/settings/Settings";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = { title: "Settings", description: "Profile, alerts and preferences." };

export default function Page() {
  return (
    <Ready>
      <Settings />
    </Ready>
  );
}
