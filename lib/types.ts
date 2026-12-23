export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  rank: number;
  /** All amounts are in US dollars. They are converted when displayed. */
  price: number;
  marketCap: number;
  volume: number;
  /** Changes in percent. */
  change24h: number;
  change7d: number;
  /** Prices of the last 7 days, oldest first. */
  week: number[];
}

export interface TrendingCoin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  price: number;
  change24h: number;
}

/** How much one US dollar is worth in each currency. */
export type Rates = Record<Currency, number>;
export type Currency = "USD" | "EUR" | "XOF" | "NGN";

export interface Market {
  coins: Coin[];
  trending: TrendingCoin[];
  totals: { marketCap: number; volume: number; change24h: number; bitcoinShare: number };
  rates: Rates;
  /** When the prices were read, as a timestamp. */
  updatedAt: number;
  /** False when the prices come from data/snapshot.json. */
  live: boolean;
}

export const RANGES = { "1D": 1, "7D": 7, "30D": 30, "1Y": 365 } as const;
export type Range = keyof typeof RANGES;

/** A price at a moment: [timestamp, dollars]. */
export type Point = [time: number, price: number];

export interface CoinDetails {
  id: string;
  symbol: string;
  name: string;
  image: string;
  rank: number | null;
  price: number;
  change24h: number;
  marketCap: number;
  volume: number;
  high24h: number;
  low24h: number;
  supply: number;
  maxSupply: number | null;
  record: number;
  recordDate: string;
  /** Empty where CoinGecko has no text in that language. */
  description: { en: string; fr: string };
  website: string | null;
}
