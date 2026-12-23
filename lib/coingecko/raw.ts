/** The parts of the CoinGecko answers that the site uses. */

export interface RawCoin {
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
export interface RawTrending {
  coins: {
    item: {
      id: string;
      symbol: string;
      name: string;
      small: string;
      data: { price: number; price_change_percentage_24h: Record<string, number> };
    };
  }[];
}
export interface RawGlobal {
  data: {
    total_market_cap: Record<string, number>;
    total_volume: Record<string, number>;
    market_cap_percentage: Record<string, number>;
    market_cap_change_percentage_24h_usd: number;
  };
}

export interface RawDetails {
  id: string;
  symbol: string;
  name: string;
  image: { small: string };
  market_cap_rank: number | null;
  description: { en?: string; fr?: string };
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
