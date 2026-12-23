import { Settings } from "@/components/settings/Settings";
import { Ready } from "@/components/ui/Ready";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("settings");

export default function Page() {
  return (
    <Ready page="settings">
      <Settings />
    </Ready>
  );
}
