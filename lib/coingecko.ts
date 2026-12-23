import "server-only";
import snapshot from "@/data/snapshot.json";
import type { Coin, CoinDetails, Market, Point } from "@/lib/types";

/** The only file that talks to CoinGecko. It runs on the server, so the key never reaches the browser. */

const API = "https://api.coingecko.com/api/v3";
/** The CFA franc is tied to the euro at this rate, by treaty. CoinGecko does not list it. */
const XOF_PER_EUR = 655.957;

async function get<T>(path: string, seconds: number): Promise<T> {
  const key = process.env.COINGECKO_API_KEY;
  const response = await fetch(API + path, {
    headers: { accept: "application/json", ...(key && { "x-cg-demo-api-key": key }) },
    next: { revalidate: seconds },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`CoinGecko answered ${response.status} for ${path.split("?")[0]}`);
  return response.json() as Promise<T>;
}

/** Icons come in several sizes, and the smallest sharp one is enough here. */
const icon = (url: string) => url.replace("/large/", "/small/");
const round = (value: number) => Number(value.toPrecision(6));
/** Keeps about `count` points, always with the last one. */
const thin = <T>(list: T[], count: number) => {
  const step = Math.max(1, Math.ceil(list.length / count));
  return list.filter((_, i) => (list.length - 1 - i) % step === 0);
};

interface RawCoin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  market_cap_rank: number;
  current_price: number | null;
  market_cap: number | null;
  total_volume: number | null;
  price_change_percentage_24h_in_currency: number | null;
  price_change_percentage_7d_in_currency: number | null;
  sparkline_in_7d?: { price: number[] };
}
interface RawTrending {
  coins: { item: { id: string; symbol: string; name: string; small: string; data: { price: number; price_change_percentage_24h: Record<string, number> } } }[];
}
interface RawGlobal {
  data: { total_market_cap: Record<string, number>; total_volume: Record<string, number>; market_cap_percentage: Record<string, number>; market_cap_change_percentage_24h_usd: number };
}

async function fetchMarket(): Promise<Market> {
  const [list, trending, { data: totals }] = await Promise.all([
    get<RawCoin[]>("/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&sparkline=true&price_change_percentage=24h,7d", 120),
    get<RawTrending>("/search/trending", 600),
    get<RawGlobal>("/global", 300),
  ]);
  const { usd, eur, ngn } = totals.total_market_cap;
  return {
    coins: list
      .filter((c) => c.current_price && c.market_cap)
      .map(
        (c): Coin => ({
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
        }),
      ),
    trending: trending.coins.slice(0, 8).map(({ item }) => ({
      id: item.id,
      symbol: item.symbol.toUpperCase(),
      name: item.name,
      image: item.small,
      price: item.data.price,
      change24h: round(item.data.price_change_percentage_24h.usd ?? 0),
    })),
    totals: { marketCap: usd, volume: totals.total_volume.usd, change24h: totals.market_cap_change_percentage_24h_usd, bitcoinShare: totals.market_cap_percentage.btc },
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

interface RawDetails {
  id: string;
  symbol: string;
  name: string;
  image: { small: string };
  market_cap_rank: number | null;
  description: { en?: string };
  links: { homepage: string[] };
  market_data: {
    current_price: { usd: number };
    price_change_percentage_24h: number | null;
    market_cap: { usd: number };
    total_volume: { usd: number };
    high_24h: { usd: number };
    low_24h: { usd: number };
    circulating_supply: number;
    max_supply: number | null;
    ath: { usd: number };
    ath_date: { usd: string };
  };
}

export async function getCoin(id: string): Promise<CoinDetails> {
  const c = await get<RawDetails>(`/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false`, 300);
  const m = c.market_data;
  const website = c.links.homepage.find((link) => /^https?:\/\//.test(link)) ?? null;
  return {
    id: c.id,
    symbol: c.symbol.toUpperCase(),
    name: c.name,
    image: c.image.small,
    rank: c.market_cap_rank,
    price: m.current_price.usd,
    change24h: m.price_change_percentage_24h ?? 0,
    marketCap: m.market_cap.usd,
    volume: m.total_volume.usd,
    high24h: m.high_24h.usd,
    low24h: m.low_24h.usd,
    supply: m.circulating_supply,
    maxSupply: m.max_supply,
    record: m.ath.usd,
    recordDate: m.ath_date.usd,
    // Descriptions may contain links. Only their text is kept, and only the first paragraph.
    description: (c.description.en ?? "").replace(/<[^>]*>/g, "").split(/\r?\n/)[0].trim(),
    website,
  };
}

export async function getHistory(id: string, days: number): Promise<Point[]> {
  const { prices } = await get<{ prices: Point[] }>(`/coins/${id}/market_chart?vs_currency=usd&days=${days}`, days === 1 ? 300 : 1800);
  return thin(prices, 160).map(([time, price]) => [time, round(price)]);
}
