import { NextResponse } from "next/server";
import { getCoin, getHistory } from "@/lib/coingecko/coin";
import { RANGES } from "@/lib/types";

/**
 * /api/coins/bitcoin           facts about a coin
 * /api/coins/bitcoin?range=7D  its prices over a period
 */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const range = new URL(request.url).searchParams.get("range");
  if (!/^[a-z0-9._-]{1,80}$/i.test(id) || (range && !Object.hasOwn(RANGES, range)))
    return NextResponse.json({ error: "Unknown coin or period" }, { status: 400 });
  try {
    const body = range ? await getHistory(id, RANGES[range as keyof typeof RANGES]) : await getCoin(id);
    return NextResponse.json(body, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" },
    });
  } catch {
    return NextResponse.json({ error: "Prices are unavailable" }, { status: 502 });
  }
}
