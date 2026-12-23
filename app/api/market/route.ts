import { NextResponse } from "next/server";
import { getMarket } from "@/lib/coingecko/market";

export const revalidate = 120;

/** The data of the pages as JSON, used by scripts/snapshot.mjs. */
export const GET = async () => NextResponse.json(await getMarket());
