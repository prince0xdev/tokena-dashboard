export const LANGS = ["en", "fr"] as const;
export type Lang = (typeof LANGS)[number];

/** The names of the languages, each in its own language. */
export const LANG_NAMES: Record<Lang, string> = { en: "English", fr: "Français" };
export const LANG_COOKIE = "lang";

export const isLang = (value: string | undefined): value is Lang => LANGS.includes(value as Lang);
export const asLang = (value: string | undefined): Lang => (isLang(value) ? value : "en");

/** The pages are built under /en and /fr, but the addresses do not show it. */
export const withoutLang = (path: string) => path.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";

export const DATES: Record<Lang, string> = { en: "en-GB", fr: "fr-FR" };
export const NUMBERS: Record<Lang, string> = { en: "en-US", fr: "fr-FR" };
