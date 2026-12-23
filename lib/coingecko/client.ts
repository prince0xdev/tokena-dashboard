import "server-only";

/** Runs on the server only, so the key never reaches the browser. */
const API = "https://api.coingecko.com/api/v3";

export async function get<T>(path: string, seconds: number): Promise<T> {
  const key = process.env.COINGECKO_API_KEY;
  const response = await fetch(API + path, {
    headers: { accept: "application/json", ...(key && { "x-cg-demo-api-key": key }) },
    next: { revalidate: seconds },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`CoinGecko answered ${response.status} for ${path.split("?")[0]}`);
  return response.json() as Promise<T>;
}

export const round = (value: number) => Number(value.toPrecision(6));
/** Keeps about `count` points, always with the last one. */
export const thin = <T>(list: T[], count: number) => {
  const step = Math.max(1, Math.ceil(list.length / count));
  return list.filter((_, i) => (list.length - 1 - i) % step === 0);
};
