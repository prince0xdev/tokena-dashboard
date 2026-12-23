import { daysAgo } from "@/lib/demo/dates";
import type { Demo, Invoice, PaymentCard } from "@/lib/demo/types";
import { NOTICES } from "./notices";
import { TRANSACTIONS } from "./transactions";

/** Card numbers reserved for tests. They cannot pay for anything. */
const CARDS: PaymentCard[] = [
  {
    id: "main",
    name: "Main card",
    number: "4242 4242 4242 4242",
    expires: "09/29",
    code: "318",
    design: "cobalt",
    frozen: false,
    online: true,
    limit: 100_000,
  },
  {
    id: "travel",
    name: "Travel card",
    number: "5555 5555 5555 4444",
    expires: "02/28",
    code: "742",
    design: "terracotta",
    frozen: false,
    online: true,
    limit: 20_000,
  },
];

const BILLS: [string, Invoice["way"], string, number, number, number, boolean][] = [
  ["Bright Hosting", "received", "Hosting for 12 months", 9_600, 6, -4, false],
  ["Atlas Studio", "sent", "Website, second part", 820_000, 12, 1, true],
  ["Kora Foods", "sent", "Mobile app design", 145_000, 9, -12, false],
  ["Safi Legal", "received", "Contract review", 4_250, 24, 3, false],
  ["Nova Retail", "sent", "Online store", 640_000, 30, 8, true],
  ["Paper and Co", "received", "Office supplies", 1_180, 35, 20, true],
  ["Lagune Travel", "sent", "Booking site", 88_000, 41, 10, false],
  ["Bright Hosting", "received", "Domain names", 320, 60, 45, true],
];

const INVOICES: Invoice[] = BILLS.map(([client, way, subject, amount, sent, due, paid], i) => ({
  id: `i${i}`,
  number: `INV-${1048 - i}`,
  client,
  way,
  subject,
  amount,
  date: daysAgo(sent),
  due: daysAgo(due),
  paid,
}));

/** The account every visitor starts with. */
export const ACCOUNT: Demo = {
  balance: 63_375_200,
  transactions: TRANSACTIONS,
  notices: NOTICES,
  cards: CARDS,
  invoices: INVOICES,
  tickets: [],
  plan: { id: "plus", yearly: false, cardId: "main" },
  profile: { name: "John Doe", email: "johndoe8@gmail.com", phone: "" },
  alerts: { payments: true, prices: true, news: true, security: true },
  twoStep: false,
  wallet: null,
  likedNews: [],
  savedNews: [],
};
