import type { Lang } from "@/lib/i18n/lang";
import type { Currency } from "@/lib/types";
import type { Invoice, Notice, NoticeKind, PaymentCard, PlanId, Profile, Ticket, Transaction } from "./types";

/** "fedapay" is mobile money: each period is paid by hand. The balance can renew by itself. */
export type PlanWay = "balance" | "fedapay";

export interface Subscription {
  id: PlanId;
  yearly: boolean;
  /** The end of the time that is paid. Null for the free plan. */
  until: string | null;
  way: PlanWay;
  renews: boolean;
}

/** A whole account: the example of a visitor, or the one of a member as the API sends it. */
export interface Demo {
  balance: number;
  transactions: Transaction[];
  notices: Notice[];
  cards: PaymentCard[];
  invoices: Invoice[];
  tickets: Ticket[];
  plan: Subscription;
  profile: Profile;
  alerts: Record<NoticeKind, boolean>;
  twoStep: boolean;
  /** Set when someone is signed in: the address that Reown gave them. */
  wallet: { address: string } | null;
  currency: Currency;
  lang: Lang;
  /** False until the questions after the first sign in are answered or skipped. */
  welcomed: boolean;
  /** The coins marked with a star. */
  favorites: string[];
  likedNews: string[];
  savedNews: string[];
}
