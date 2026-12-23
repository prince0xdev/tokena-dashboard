import { daysAgo } from "@/lib/demo/days";
import type { Notice, NoticeKind } from "@/lib/demo/types";
import { PATHS } from "@/lib/routes";

/** Days ago, kind, text in messages/, page, already read. */
const LIST: [number, NoticeKind, Notice["note"], string, boolean][] = [
  [0.02, "prices", "bitcoinMoves", "/?coin=bitcoin", false],
  [0.2, "payments", "lunchPaid", PATHS.activities, false],
  [0.6, "security", "newSignIn", PATHS.settings, false],
  [1.3, "payments", "atlasPaid", PATHS.activities, false],
  [2.1, "news", "newArticle", PATHS.news, true],
  [3.1, "payments", "rentPaid", PATHS.activities, true],
  [4.5, "payments", "invoiceDue", PATHS.invoices, true],
  [6.2, "prices", "ethereumAlert", "/?coin=ethereum", true],
  [9.0, "security", "passwordChanged", PATHS.help, true],
];
export const NOTICES: Notice[] = LIST.map(([days, kind, note, href, read], i) => ({
  id: `n${i}`,
  date: daysAgo(days),
  kind,
  note,
  href,
  read,
}));
