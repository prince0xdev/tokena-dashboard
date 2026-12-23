import "i18next";
import type { Messages } from "@/messages";

/** English is the reference: t("...") refuses a name that is not in messages/en. */
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: Messages };
  }
}
