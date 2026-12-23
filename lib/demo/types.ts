import type { DesignId } from "@/data/card-designs";

export type TransactionKind = "deposit" | "withdrawal" | "card" | "trade" | "bill";

export interface Transaction {
  id: string;
  date: string;
  label: string;
  category: string;
  kind: TransactionKind;
  /** US dollars. Negative when money leaves the account. */
  amount: number;
  method: string;
  cardId?: string;
}

export type NoticeKind = "payments" | "prices" | "news" | "security";

export interface Notice {
  id: string;
  date: string;
  kind: NoticeKind;
  title: string;
  text: string;
  href: string;
  read: boolean;
}

export interface PaymentCard {
  id: string;
  name: string;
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
  subject: string;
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
  reply?: string;
}

export interface Demo {
  balance: number;
  transactions: Transaction[];
  notices: Notice[];
  cards: PaymentCard[];
  invoices: Invoice[];
  tickets: Ticket[];
  plan: { id: string; yearly: boolean; cardId: string };
  profile: { name: string; email: string; phone: string; team?: string };
  alerts: Record<NoticeKind, boolean>;
  twoStep: boolean;
  wallet: { name: string; address: string } | null;
  likedNews: string[];
  savedNews: string[];
}
