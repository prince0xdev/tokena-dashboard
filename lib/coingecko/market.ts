import snapshot from "@/data/snapshot.json";
import type { Coin, Market } from "@/lib/types";
import { get, round, thin } from "./client";
import type { RawCoin, RawGlobal, RawTrending } from "./raw";

/** The CFA franc is tied to the euro at this rate, by treaty. CoinGecko does not list it. */
const XOF_PER_EUR = 655.957;

/** Icons come in several sizes, and the smallest sharp one is enough here. */
const icon = (url: string) => url.replace("/large/", "/small/");
async function fetchMarket(): Promise<Market> {
  const [list, trending, { data: totals }] = await Promise.all([
    get<RawCoin[]>(
      "/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&sparkline=true&price_change_percentage=24h,7d",
      120,
    ),
    get<RawTrending>("/search/trending", 600),
    get<RawGlobal>("/global", 300),
  ]);
  const { usd, eur, ngn } = totals.total_market_cap;
  return {
    coins: list
      .filter((c) => c.current_price && c.market_cap)
      .map((c): Coin => ({
        id: c.id,
        symbol: c.symbol.toUpperCase(),
        name: c.name,
        image: icon(c.image),
        rank: c.market_cap_rank,
        price: c.current_price!,
        marketCap: c.market_cap!,
        volume: c.total_volume ?? 0,
        change24h: round(c.price_change_percentage_24h_in_currency ?? 0),
        change7d: round(c.price_change_percentage_7d_in_currency ?? 0),
        week: thin(c.sparkline_in_7d?.price ?? [], 42).map(round),
      })),
    trending: trending.coins.slice(0, 8).map(({ item }) => ({
      id: item.id,
      symbol: item.symbol.toUpperCase(),
      name: item.name,
      image: item.small,
      price: item.data.price,
      change24h: round(item.data.price_change_percentage_24h.usd ?? 0),
    })),
    totals: {
      marketCap: usd,
      volume: totals.total_volume.usd,
      change24h: totals.market_cap_change_percentage_24h_usd,
      bitcoinShare: totals.market_cap_percentage.btc,
    },
    // The same total in each currency gives the exchange rates without another request.
    rates: { USD: 1, EUR: eur / usd, XOF: (eur / usd) * XOF_PER_EUR, NGN: ngn / usd },
    updatedAt: Date.now(),
    live: true,
  };
}

/**
 * The market, or the prices saved in data/snapshot.json when CoinGecko cannot be reached.
 * On the live site an error is thrown instead: Next.js then keeps serving the last good page.
 */
export async function getMarket(): Promise<Market> {
  try {
    return await fetchMarket();
  } catch (error) {
    const building = process.env.NEXT_PHASE === "phase-production-build";
    if (process.env.NODE_ENV === "production" && !building) throw error;
    console.warn("Using the saved prices:", (error as Error).message);
    return { ...(snapshot as Omit<Market, "live">), live: false };
  }
}
