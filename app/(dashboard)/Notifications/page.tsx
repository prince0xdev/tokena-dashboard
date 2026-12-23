import type { Metadata } from "next";
import { Notifications } from "@/components/notifications/Notifications";
import { Ready } from "@/components/ui/Ready";

export const metadata: Metadata = { title: "Notifications", description: "What happened on the account." };

export default function Page() {
  return (
    <Ready>
      <Notifications />
    </Ready>
  );
}
