import { Bell, ChartNoAxesColumn, ClipboardList, CreditCard, Headphones, House, Newspaper, Settings, ShieldEllipsis, Wallet, type LucideIcon } from "lucide-react";

export interface MenuItem {
  name: string;
  /** The same addresses as in the first version. */
  href: string;
  icon: LucideIcon;
  /** Shows an arrow on the right. */
  more?: boolean;
}

export const MENU: MenuItem[] = [
  { name: "Dashboard", href: "/Dashboard", icon: House },
  { name: "News", href: "/News", icon: Newspaper },
  { name: "Activities", href: "/Activities", icon: ChartNoAxesColumn },
  { name: "Card", href: "/Card", icon: CreditCard },
  { name: "Reports", href: "/Reports", icon: ClipboardList, more: true },
  { name: "Notifications", href: "/Notifications", icon: Bell },
  { name: "Billing", href: "/Billing", icon: Wallet },
  { name: "Invoices", href: "/Invoices", icon: ShieldEllipsis },
  { name: "Help Center", href: "/HelpCenter", icon: Headphones },
  { name: "Settings", href: "/Settings", icon: Settings },
];

/** The menu entry of an address. The home page is the dashboard too. */
export const menuItemOf = (path: string) => MENU.find(({ href }) => href === path) ?? MENU[0];
