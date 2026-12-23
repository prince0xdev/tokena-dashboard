import { PATHS } from "@/lib/routes";
import type { Demo } from "./demo";
import type { Invoice, Notice, PaymentCard, Transaction } from "./types";

/** Each function takes the account and returns the account after the change. */

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
const now = () => new Date().toISOString();

type NewTransaction = Omit<Transaction, "id" | "date"> & { id?: string };
type NewNotice = Omit<Notice, "id" | "date" | "read">;

export const record = (demo: Demo, transaction: NewTransaction): Demo => ({
  ...demo,
  balance: demo.balance + transaction.amount,
  transactions: [{ id: newId(), date: now(), ...transaction }, ...demo.transactions],
});

/** Adds a notification, unless this kind is turned off in the settings. */
export const notify = (demo: Demo, notice: NewNotice): Demo =>
  demo.alerts[notice.kind]
    ? { ...demo, notices: [{ ...notice, id: newId(), date: now(), read: false }, ...demo.notices] }
    : demo;

export const updateCard = (demo: Demo, id: string, change: Partial<PaymentCard>): Demo => ({
  ...demo,
  cards: demo.cards.map((card) => (card.id === id ? { ...card, ...change } : card)),
});

export const addInvoice = (demo: Demo, invoice: Omit<Invoice, "id" | "number" | "date">): Demo => ({
  ...demo,
  invoices: [
    { ...invoice, id: newId(), number: `INV-${1041 + demo.invoices.length}`, date: now() },
    ...demo.invoices,
  ],
});

/** Pays a received invoice, or marks a sent one as paid by the client. */
export function settleInvoice(demo: Demo, { id, client, way, amount, number }: Invoice): Demo {
  const received = way === "received";
  const paid = {
    ...demo,
    invoices: demo.invoices.map((invoice) => (invoice.id === id ? { ...invoice, paid: true } : invoice)),
  };
  const recorded = record(paid, {
    label: received
      ? { key: "invoicePayment", values: { number, client } }
      : { key: "clientPayment", values: { client } },
    category: received ? "invoices" : "income",
    kind: received ? "bill" : "deposit",
    amount: received ? -amount : amount,
    method: "bank",
  });
  return notify(recorded, {
    kind: "payments",
    note: received ? "invoicePaid" : "clientPaid",
    values: { number, client },
    href: PATHS.invoices,
  });
}

/** Adds a deposit paid at FedaPay. Doing it again with the same payment changes nothing. */
export function deposited(demo: Demo, payment: string, amount: number): Demo {
  const id = `fedapay-${payment}`;
  if (demo.transactions.some((known) => known.id === id)) return demo;
  const paid = record(demo, {
    id,
    label: { key: "deposit" },
    category: "transfer",
    kind: "deposit",
    amount,
    method: "fedapay",
  });
  return notify(paid, { kind: "payments", note: "deposited", values: { amount }, href: PATHS.activities });
}
