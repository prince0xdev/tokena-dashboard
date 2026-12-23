import { daysAgo } from "@/lib/demo/days";
import type { Demo } from "@/lib/demo/demo";
import type { Invoice, PaymentCard } from "@/lib/demo/types";
import type { Messages } from "@/messages";
import { NOTICES } from "./notices";
import { TRANSACTIONS } from "./transactions";

/** Card numbers reserved for tests. They cannot pay for anything. */
const CARDS: PaymentCard[] = [
  {
    id: "main",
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
    number: "5555 5555 5555 4444",
    expires: "02/28",
    code: "742",
    design: "terracotta",
    frozen: false,
    online: true,
    limit: 20_000,
  },
];

const BILLS: [string, Invoice["way"], keyof Messages["demo"], number, number, number, boolean][] = [
  ["Bright Hosting", "received", "hosting", 9_600, 6, -4, false],
  ["Atlas Studio", "sent", "website", 820_000, 12, 1, true],
  ["Kora Foods", "sent", "mobileDesign", 145_000, 9, -12, false],
  ["Safi Legal", "received", "contract", 4_250, 24, 3, false],
  ["Nova Retail", "sent", "store", 640_000, 30, 8, true],
  ["Paper and Co", "received", "supplies", 1_180, 35, 20, true],
  ["Lagune Travel", "sent", "booking", 88_000, 41, 10, false],
  ["Bright Hosting", "received", "domains", 320, 60, 45, true],
];

const INVOICES: Invoice[] = BILLS.map(([client, way, subject, amount, sent, due, paid], i) => ({
  id: `i${i}`,
  number: `INV-${1048 - i}`,
  client,
  way,
  subject: { key: subject },
  amount,
  date: daysAgo(sent),
  due: daysAgo(due),
  paid,
}));

/** The account every visitor starts with, to see what the site can do. */
export const ACCOUNT: Demo = {
  balance: 63_375_200,
  transactions: TRANSACTIONS,
  notices: NOTICES,
  cards: CARDS,
  invoices: INVOICES,
  tickets: [],
  plan: { id: "plus", yearly: false, until: daysAgo(-18), way: "balance", renews: true },
  profile: { name: "John Doe", email: "johndoe8@gmail.com", phone: "", photo: "/user.webp" },
  alerts: { payments: true, prices: true, news: true, security: true },
  twoStep: false,
  wallet: null,
  currency: "USD",
  lang: "en",
  welcomed: false,
  favorites: [],
  likedNews: [],
  savedNews: [],
};

/** The account of a new member: the money and the lists are their own from the first day. */
export const NEW_ACCOUNT: Demo = {
  ...ACCOUNT,
  balance: 0,
  transactions: [],
  notices: [],
  invoices: [],
  plan: { id: "free", yearly: false, until: null, way: "balance", renews: false },
};
