import { Notifications } from "@/components/notifications/Notifications";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("notifications");

export default function Page() {
  return (
    <Ready page="notifications">
      <Notifications />
    </Ready>
  );
}
