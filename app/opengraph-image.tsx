import { ImageResponse } from "next/og";
import { getMarket } from "@/lib/coingecko";
import { direction, percent } from "@/lib/format";
import { treemap } from "@/lib/treemap";

/** The picture shown when the site is shared: today's sentence above today's map. */
export const alt = "Tokena, a map of the crypto market";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

const [WIDTH, HEIGHT] = [1080, 330];
const COLORS = { up: "#7eaaff", down: "#ff9b84", flat: "#dde2ec" };

export default async function ShareImage() {
  const { coins, totals } = await getMarket();
  const way = direction(totals.change24h);
  const tiles = treemap(coins.slice(0, 30), (coin) => coin.marketCap, WIDTH / HEIGHT);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 60, background: "#f4f6fa", color: "#0b1530" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34 }}>Tokena</div>
          <div style={{ fontSize: 68, letterSpacing: -2, marginTop: 14 }}>{`The crypto market is ${way === "flat" ? "flat" : `${way} ${percent(totals.change24h)}`} today`}</div>
        </div>
        <div style={{ display: "flex", position: "relative", width: WIDTH, height: HEIGHT }}>
          {tiles.map(({ item: coin, ...tile }) => {
            const [width, height] = [(tile.width / 100) * WIDTH - 3, (tile.height / 100) * HEIGHT - 3];
            const named = width > 90 && height > 50;
            return (
              <div key={coin.id} style={{ position: "absolute", display: "flex", left: `${tile.x}%`, top: `${tile.y}%`, width, height, padding: named ? 12 : 0, borderRadius: 6, fontSize: 26, background: COLORS[direction(coin.change24h)] }}>
                {named ? coin.symbol : ""}
              </div>
            );
          })}
        </div>
      </div>
    ),
    size,
  );
}
