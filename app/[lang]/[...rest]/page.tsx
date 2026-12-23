import { notFound } from "next/navigation";

export const dynamicParams = true;

/** Every unknown address, so that the page that says so is in the visitor's language. */
export default function Page() {
  notFound();
}
