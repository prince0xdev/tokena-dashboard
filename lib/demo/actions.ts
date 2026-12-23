import type { Demo, Invoice, Notice, PaymentCard, Transaction } from "./types";

/** Each function takes the account and returns the account after the change. */

let count = 0;
export const newId = () => `${Date.now().toString(36)}-${count++}`;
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
    label: received ? `Invoice ${number}, ${client}` : `Client payment, ${client}`,
    category: received ? "Invoices" : "Income",
    kind: received ? "bill" : "deposit",
    amount: received ? -amount : amount,
    method: "Bank transfer",
  });
  return notify(recorded, {
    kind: "payments",
    title: received ? "Invoice paid" : "Money received",
    text: received ? `${number} from ${client} is paid.` : `${client} paid ${number}.`,
    href: "/Invoices",
  });
}

export const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((other) => other !== id) : [...list, id];
