import { NextResponse } from "next/server";
import { isFedapayReady, paymentState } from "@/lib/fedapay";

/** Asks FedaPay for the state of a payment. The one in the address of the page could be made up. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d{1,12}$/.test(id) || !isFedapayReady())
    return NextResponse.json({ error: "Unknown payment" }, { status: 404 });
  try {
    return NextResponse.json({ state: await paymentState(id) });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "FedaPay does not answer" }, { status: 502 });
  }
}
