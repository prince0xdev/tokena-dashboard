import type { Metadata } from "next";
import { Welcome } from "@/components/welcome/Welcome";

export const metadata: Metadata = {
  title: "Welcome",
  description: "Four short questions to prepare your account.",
};

export default function Page() {
  return <Welcome />;
}
