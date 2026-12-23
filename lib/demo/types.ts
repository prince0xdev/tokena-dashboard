import type { DesignId } from "@/data/card-designs";
import type { Messages } from "@/messages";
import type { Say, Values } from "./say";

export type Category = keyof Messages["categories"];
/** How a payment is made. A card uses its own id. */
export type Method = keyof Messages["methods"];

export type TransactionKind = "deposit" | "withdrawal" | "card" | "trade" | "bill";

export interface Transaction {
  id: string;
  date: string;
  label: Say;
  category: Category;
  kind: TransactionKind;
  /** US dollars. Negative when money leaves the account. */
  amount: number;
  method: Method;
  cardId?: string;
}

export type NoticeKind = "payments" | "prices" | "news" | "security";

export interface Notice {
  id: string;
  date: string;
  kind: NoticeKind;
  /** The name of its text in messages/, and what fills it. */
  note: keyof Messages["notices"];
  values?: Values;
  href: string;
  read: boolean;
}

export interface PaymentCard {
  id: "main" | "travel";
  number: string;
  expires: string;
  code: string;
  design: DesignId;
  frozen: boolean;
  online: boolean;
  /** Most that can be spent in 30 days. */
  limit: number;
}

export interface Invoice {
  id: string;
  number: string;
  client: string;
  /** "received" is to be paid, "sent" is waiting for the client. */
  way: "received" | "sent";
  subject: Say;
  amount: number;
  date: string;
  due: string;
  paid: boolean;
}

export interface Ticket {
  id: string;
  date: string;
  subject: string;
  message: string;
  answered?: boolean;
}

export interface Profile {
  name: string;
  email: string;
  phone: string;
  team?: string;
  photo?: string;
}

export type PlanId = keyof Messages["billing"]["plans"];

export interface Demo {
  balance: number;
  transactions: Transaction[];
  notices: Notice[];
  cards: PaymentCard[];
  invoices: Invoice[];
  tickets: Ticket[];
  plan: { id: PlanId; yearly: boolean; cardId: PaymentCard["id"] };
  profile: Profile;
  alerts: Record<NoticeKind, boolean>;
  twoStep: boolean;
  wallet: {
    address: string;
    /** The email of a Google, GitHub or email sign in, and the profile that comes back after it. */
    email?: string;
    guest?: Profile;
  } | null;
  /** The last person who signed out. */
  last?: { email: string; name: string };
  likedNews: string[];
  savedNews: string[];
}
