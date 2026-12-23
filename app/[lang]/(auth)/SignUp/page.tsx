import { AuthForm } from "@/components/auth/AuthForm";
import { pageMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = pageMetadata("signUp");

export default function Page() {
  return <AuthForm mode="signUp" />;
}
