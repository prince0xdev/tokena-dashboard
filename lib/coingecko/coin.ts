import type { CoinDetails, Point } from "@/lib/types";
import { get, round, thin } from "./client";
import type { RawDetails } from "./raw";

/** Descriptions may contain links. Only their text is kept, and only the first paragraph. */
const firstParagraph = (text = "") =>
  text
    .replace(/<[^>]*>/g, "")
    .trim()
    .split(/\r?\n/)[0]
    .trim();

export async function getCoin(id: string): Promise<CoinDetails> {
  const c = await get<RawDetails>(
    `/coins/${id}?localization=true&tickers=false&community_data=false&developer_data=false`,
    300,
  );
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
    description: { en: firstParagraph(c.description.en), fr: firstParagraph(c.description.fr) },
    website,
  };
}

export async function getHistory(id: string, days: number): Promise<Point[]> {
  const { prices } = await get<{ prices: Point[] }>(
    `/coins/${id}/market_chart?vs_currency=usd&days=${days}`,
    days === 1 ? 300 : 1800,
  );
  return thin(prices, 160).map(([time, price]) => [time, round(price)]);
}
