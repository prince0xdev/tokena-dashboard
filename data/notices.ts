import { daysAgo } from "@/lib/demo/days";
import type { Notice, NoticeKind } from "@/lib/demo/types";

/** Days ago, kind, text in messages/, page, already read. */
const LIST: [number, NoticeKind, Notice["note"], string, boolean][] = [
  [0.02, "prices", "bitcoinMoves", "/?coin=bitcoin", false],
  [0.2, "payments", "lunchPaid", "/Activities", false],
  [0.6, "security", "newSignIn", "/Settings", false],
  [1.3, "payments", "atlasPaid", "/Activities", false],
  [2.1, "news", "newArticle", "/News", true],
  [3.1, "payments", "rentPaid", "/Activities", true],
  [4.5, "payments", "invoiceDue", "/Invoices", true],
  [6.2, "prices", "ethereumAlert", "/?coin=ethereum", true],
  [9.0, "security", "passwordChanged", "/HelpCenter", true],
];
export const NOTICES: Notice[] = LIST.map(([days, kind, note, href, read], i) => ({
  id: `n${i}`,
  date: daysAgo(days),
  kind,
  note,
  href,
  read,
}));
