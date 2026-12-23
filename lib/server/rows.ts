import "server-only";
import { ACCOUNT } from "@/data/account";
import type { Demo } from "@/lib/demo/demo";
import type { Invoice, Notice, PaymentCard, Ticket, Transaction } from "@/lib/demo/types";

type Row = Record<string, unknown> & { id: string };
/** How the lists of an account are written in their table, and read back. */
interface Table {
  write: (item: never) => Row;
  read: (row: Row) => object;
}
const asItIs = (row: Row) => row;

export const TABLES = {
  /** The numbers are examples and the same for everyone, so they stay in data/account.ts. */
  cards: {
    write: ({ id, design, frozen, online, limit }: PaymentCard) => ({
      id,
      design,
      frozen,
      online,
      spending_limit: limit,
    }),
    read: ({ spending_limit, ...row }) => ({
      ...ACCOUNT.cards.find(({ id }) => id === row.id),
      ...row,
      limit: spending_limit,
    }),
  },
  transactions: {
    write: ({ cardId, ...item }: Transaction) => ({ ...item, card_id: cardId ?? null }),
    read: ({ card_id, ...row }) => ({ ...row, ...(card_id ? { cardId: card_id } : {}) }),
  },
  notices: {
    write: ({ values, ...item }: Notice) => ({ ...item, details: values ?? null }),
    read: ({ details, ...row }) => ({ ...row, ...(details ? { values: details } : {}) }),
  },
  invoices: { write: (item: Invoice) => ({ ...item }), read: asItIs },
  tickets: {
    write: (item: Ticket) => ({ ...item, answered: item.answered ?? false }),
    read: asItIs,
  },
} satisfies Record<string, Table>;
export type TableName = keyof typeof TABLES;

/** The columns of the users table. */
export const writeUser = (demo: Demo) => ({
  name: demo.profile.name,
  email: demo.profile.email,
  phone: demo.profile.phone,
  team: demo.profile.team ?? "",
  use: demo.profile.use ?? null,
  team_size: demo.profile.size ?? null,
  lang: demo.lang,
  currency: demo.currency,
  balance: demo.balance,
  plan: demo.plan.id,
  plan_yearly: demo.plan.yearly,
  plan_until: demo.plan.until,
  plan_way: demo.plan.way,
  plan_renews: demo.plan.renews,
  alerts: demo.alerts,
  two_step: demo.twoStep,
  welcomed: demo.welcomed,
  favorites: demo.favorites,
  liked_news: demo.likedNews,
  saved_news: demo.savedNews,
});
type UserRow = ReturnType<typeof writeUser> & { address: string; photo_version: string | null };

export const photoAddress = (version: string) => `/api/account/photo?v=${version}`;

export const readUser = (row: UserRow) => ({
  balance: row.balance,
  plan: {
    id: row.plan,
    yearly: row.plan_yearly,
    until: row.plan_until,
    way: row.plan_way,
    renews: row.plan_renews,
  },
  profile: {
    name: row.name,
    email: row.email,
    phone: row.phone,
    photo: row.photo_version ? photoAddress(row.photo_version) : undefined,
    team: row.team,
    use: row.use ?? undefined,
    size: row.team_size ?? undefined,
  },
  alerts: row.alerts,
  twoStep: row.two_step,
  wallet: { address: row.address },
  currency: row.currency,
  lang: row.lang,
  welcomed: row.welcomed,
  favorites: row.favorites,
  likedNews: row.liked_news,
  savedNews: row.saved_news,
});
