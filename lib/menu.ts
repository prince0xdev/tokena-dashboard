import {
  Bell,
  ChartNoAxesColumn,
  ClipboardList,
  CreditCard,
  Headphones,
  House,
  Newspaper,
  Settings,
  ShieldEllipsis,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { withoutLang } from "@/lib/i18n/lang";
import { PATHS } from "@/lib/routes";
import type { Messages } from "@/messages";

export interface MenuItem {
  /** The page in messages/, which gives the name of the entry. */
  id: keyof Messages["pages"];
  href: string;
  icon: LucideIcon;
  /** Parts of the page, shown under the entry. */
  parts?: (keyof Messages["reports"]["parts"])[];
}

export const MENU: MenuItem[] = [
  { id: "dashboard", href: PATHS.dashboard, icon: House },
  { id: "news", href: PATHS.news, icon: Newspaper },
  { id: "activities", href: PATHS.activities, icon: ChartNoAxesColumn },
  { id: "card", href: PATHS.card, icon: CreditCard },
  { id: "reports", href: PATHS.reports, icon: ClipboardList, parts: ["balance", "flow", "categories"] },
  { id: "notifications", href: PATHS.notifications, icon: Bell },
  { id: "billing", href: PATHS.billing, icon: Wallet },
  { id: "invoices", href: PATHS.invoices, icon: ShieldEllipsis },
  { id: "help", href: PATHS.help, icon: Headphones },
  { id: "settings", href: PATHS.settings, icon: Settings },
];

/** The menu entry of an address. The home page is the dashboard too. */
export const menuItemOf = (path: string) => MENU.find(({ href }) => href === withoutLang(path)) ?? MENU[0];
