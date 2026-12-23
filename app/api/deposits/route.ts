import { NextResponse } from "next/server";
import { MAX_FRANCS, MIN_FRANCS } from "@/lib/deposit-limits";
import { createPayment, isFedapayReady } from "@/lib/fedapay";
import type { Messages } from "@/messages";

/** The page writes the error in the visitor's language, from its name in messages/. */
const refuse = (error: keyof Messages["money"]["deposit"]["errors"], status: number) =>
  NextResponse.json({ error }, { status });

/** Creates a test payment and gives the address of its FedaPay page. */
export async function POST(request: Request) {
  if (!isFedapayReady()) return refuse("setup", 503);
  const body = (await request.json().catch(() => null)) as { francs?: unknown } | null;
  const francs = body?.francs;
  if (typeof francs !== "number" || !Number.isInteger(francs) || francs < MIN_FRANCS || francs > MAX_FRANCS)
    return refuse("amount", 400);
  try {
    const { id, payment_url } = await createPayment(francs, new URL("/Deposit", request.url).href);
    return NextResponse.json({ id: String(id), url: payment_url });
  } catch (error) {
    console.error(error);
    return refuse("silent", 502);
  }
}
