import { Welcome } from "@/components/welcome/Welcome";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("welcome");

export default function Page() {
  return <Welcome />;
}
