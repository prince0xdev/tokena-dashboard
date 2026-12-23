import { NextResponse } from "next/server";
import { MAX_FRANCS, MIN_FRANCS } from "@/lib/deposit-limits";
import { createPayment, isFedapayReady } from "@/lib/fedapay";

const refuse = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Creates a test payment and gives the address of its FedaPay page. */
export async function POST(request: Request) {
  if (!isFedapayReady()) return refuse("Test deposits are not set up on this site.", 503);
  const body = (await request.json().catch(() => null)) as { francs?: unknown } | null;
  const francs = body?.francs;
  if (typeof francs !== "number" || !Number.isInteger(francs) || francs < MIN_FRANCS || francs > MAX_FRANCS)
    return refuse("This amount cannot be deposited.", 400);
  try {
    const { id, payment_url } = await createPayment(francs, new URL("/Deposit", request.url).href);
    return NextResponse.json({ id: String(id), url: payment_url });
  } catch (error) {
    console.error(error);
    return refuse("FedaPay does not answer. Try again in a moment.", 502);
  }
}
