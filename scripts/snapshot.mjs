/**
 * Saves the prices of the running site to data/snapshot.json, used when CoinGecko cannot be reached.
 * Start the site with `npm run dev`, then run `npm run snapshot`.
 */
import { writeFile } from "node:fs/promises";

const response = await fetch("http://localhost:3000/api/market");
const { live, ...market } = await response.json();
if (!live) throw new Error("The site is already using the saved prices. Check your connection.");
await writeFile(new URL("../data/snapshot.json", import.meta.url), JSON.stringify(market));
console.log(`Saved ${market.coins.length} coins.`);
