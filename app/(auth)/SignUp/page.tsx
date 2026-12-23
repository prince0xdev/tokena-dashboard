import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create a Tokena account in a minute.",
};

export default function Page() {
  return <AuthForm mode="signUp" />;
}
