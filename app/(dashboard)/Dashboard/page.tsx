import type { Metadata } from "next";

export { default } from "../page";

export const revalidate = 120;
/** Same content as the home page, which is the address search engines should keep. */
export const metadata: Metadata = { title: "Dashboard", alternates: { canonical: "/" } };
