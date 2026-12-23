import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Open your Tokena account.",
};

export default function Page() {
  return <AuthForm mode="signIn" />;
}
