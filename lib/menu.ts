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

export interface MenuItem {
  name: string;
  href: string;
  icon: LucideIcon;
  /** Parts of the page, shown under the entry. */
  parts?: { name: string; id: string }[];
}

const REPORT_PARTS = [
  { name: "Balance", id: "balance" },
  { name: "Income and spending", id: "flow" },
  { name: "Categories", id: "categories" },
];

export const MENU: MenuItem[] = [
  { name: "Dashboard", href: "/Dashboard", icon: House },
  { name: "News", href: "/News", icon: Newspaper },
  { name: "Activities", href: "/Activities", icon: ChartNoAxesColumn },
  { name: "Card", href: "/Card", icon: CreditCard },
  { name: "Reports", href: "/Reports", icon: ClipboardList, parts: REPORT_PARTS },
  { name: "Notifications", href: "/Notifications", icon: Bell },
  { name: "Billing", href: "/Billing", icon: Wallet },
  { name: "Invoices", href: "/Invoices", icon: ShieldEllipsis },
  { name: "Help Center", href: "/HelpCenter", icon: Headphones },
  { name: "Settings", href: "/Settings", icon: Settings },
];

/** The menu entry of an address. The home page is the dashboard too. */
export const menuItemOf = (path: string) => MENU.find(({ href }) => href === path) ?? MENU[0];
