/** Every page of the site. The addresses are written here only. */
export const PATHS = {
  dashboard: "/dashboard",
  news: "/news",
  activities: "/activities",
  card: "/card",
  reports: "/reports",
  notifications: "/notifications",
  billing: "/billing",
  invoices: "/invoices",
  help: "/help-center",
  settings: "/settings",
  deposit: "/deposit",
  signIn: "/sign-in",
  signUp: "/sign-up",
  welcome: "/welcome",
} as const;

/** The first links of the site had capitals: /HelpCenter is now /help-center. */
export const tidyPath = (path: string) => path.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
