import "server-only";

/** Test payments with FedaPay. No real money can move: only a test key is accepted. */
const API = "https://sandbox-api.fedapay.com/v1";

export const isFedapayReady = () => !!process.env.FEDAPAY_SECRET_KEY?.startsWith("sk_sandbox");

export interface Customer {
  firstname: string;
  lastname: string;
  email: string;
  phone_number?: { number: string; country: string };
}

interface Payment {
  id: number;
  status: string;
  payment_url: string;
}

async function call(path: string, body?: object): Promise<Payment> {
  const response = await fetch(API + path, {
    method: body ? "POST" : "GET",
    headers: {
      authorization: `Bearer ${process.env.FEDAPAY_SECRET_KEY}`,
      "content-type": "application/json",
    },
    body: body && JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`FedaPay answered ${response.status}`);
  const answer = (await response.json()) as { "v1/transaction": Payment };
  return answer["v1/transaction"];
}

interface NewPayment {
  /** A whole number of CFA francs. */
  francs: number;
  description: string;
  /** Where the visitor comes back after the payment. */
  returnTo: string;
  customer?: Customer;
}

export async function createPayment({ francs, description, returnTo, customer }: NewPayment) {
  const payment = {
    description,
    amount: francs,
    currency: { iso: "XOF" },
    callback_url: returnTo,
  };
  if (!customer) return call("/transactions", payment);
  try {
    return await call("/transactions", { ...payment, customer });
  } catch (error) {
    // FedaPay checks the phone number too. Its page then asks for it, and the deposit still works.
    if (!/ (400|422)$/.test(String(error))) throw error;
    return call("/transactions", payment);
  }
}

export type PaymentState = "paid" | "waiting" | "refused";

export async function paymentState(id: string): Promise<PaymentState> {
  const { status } = await call(`/transactions/${id}`);
  if (status === "approved" || status === "transferred") return "paid";
  return status === "pending" ? "waiting" : "refused";
}
