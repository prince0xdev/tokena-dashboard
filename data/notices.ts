import { daysAgo } from "@/lib/demo/dates";
import type { Notice, NoticeKind } from "@/lib/demo/types";

const LIST: [number, NoticeKind, string, string, string, boolean][] = [
  [
    0.02,
    "prices",
    "Bitcoin is moving",
    "Its price changed quickly in the last hour.",
    "/?coin=bitcoin",
    false,
  ],
  [0.2, "payments", "Card payment", "Team lunch was paid with your main card.", "/Activities", false],
  [0.6, "security", "New sign in", "Your account was opened from Chrome in Cotonou.", "/Settings", false],
  [1.3, "payments", "Money received", "Atlas Studio paid its invoice.", "/Activities", false],
  [2.1, "news", "New article", "Stablecoins: why their price does not move.", "/News", true],
  [3.1, "payments", "Rent paid", "Your office rent was sent.", "/Activities", true],
  [4.5, "payments", "Invoice due soon", "Bright Hosting expects a payment this week.", "/Invoices", true],
  [6.2, "prices", "Ethereum passed your alert", "Open the coin to see its chart.", "/?coin=ethereum", true],
  [9.0, "security", "Password changed", "If it was not you, contact the help center.", "/HelpCenter", true],
];

export const NOTICES: Notice[] = LIST.map(([days, kind, title, text, href, read], i) => ({
  id: `n${i}`,
  date: daysAgo(days),
  kind,
  title,
  text,
  href,
  read,
}));
