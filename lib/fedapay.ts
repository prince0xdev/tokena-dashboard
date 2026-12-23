import "server-only";

/** Test payments with FedaPay. No real money can move: only a test key is accepted. */
const API = "https://sandbox-api.fedapay.com/v1";

export const isFedapayReady = () => !!process.env.FEDAPAY_SECRET_KEY?.startsWith("sk_sandbox");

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

/** `francs` is a whole number of CFA francs. The visitor comes back to `returnTo` after the payment. */
export const createPayment = (francs: number, returnTo: string) =>
  call("/transactions", {
    description: "Tokena test deposit",
    amount: francs,
    currency: { iso: "XOF" },
    callback_url: returnTo,
  });

export type PaymentState = "paid" | "waiting" | "refused";

export async function paymentState(id: string): Promise<PaymentState> {
  const { status } = await call(`/transactions/${id}`);
  if (status === "approved" || status === "transferred") return "paid";
  return status === "pending" ? "waiting" : "refused";
}
