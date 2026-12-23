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
  { id: "dashboard", href: "/Dashboard", icon: House },
  { id: "news", href: "/News", icon: Newspaper },
  { id: "activities", href: "/Activities", icon: ChartNoAxesColumn },
  { id: "card", href: "/Card", icon: CreditCard },
  { id: "reports", href: "/Reports", icon: ClipboardList, parts: ["balance", "flow", "categories"] },
  { id: "notifications", href: "/Notifications", icon: Bell },
  { id: "billing", href: "/Billing", icon: Wallet },
  { id: "invoices", href: "/Invoices", icon: ShieldEllipsis },
  { id: "help", href: "/HelpCenter", icon: Headphones },
  { id: "settings", href: "/Settings", icon: Settings },
];

/** The menu entry of an address. The home page is the dashboard too. */
export const menuItemOf = (path: string) => MENU.find(({ href }) => href === withoutLang(path)) ?? MENU[0];
