import { pageMetadata } from "@/lib/i18n/metadata";

export { default } from "../page";

export const revalidate = 120;
/** Same content as the home page, which is the address search engines should keep. */
export const generateMetadata = pageMetadata("dashboard", { alternates: { canonical: "/" } });
