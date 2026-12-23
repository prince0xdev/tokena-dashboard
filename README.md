# Tokena

The crypto market at a glance: a map of the 40 largest coins, live prices, and a private portfolio.

![The market map in Tokena](docs/markets.png)

**Live site:** https://figma2code-week3-ed2.vercel.app

## What it does

- **Market map.** Each tile is a coin. Its size is what the coin is worth in total, its colour is how its price moved today.
- **Coin list.** The 100 largest coins, with search, sorting, favorites and filters.
- **Coin details.** Price chart over 1 day, 7 days, 30 days or 1 year, key figures and a description. Each coin has its own link, such as `/?coin=bitcoin`.
- **Portfolio.** Add the coins you own to see what they are worth. The list stays in your browser: there is no account.
- **Four currencies.** US dollar, euro, CFA franc and naira.
- **Light and dark themes**, on a phone or a computer, with a mouse, a finger or a keyboard.

| Coin details | Portfolio | Phone |
| --- | --- | --- |
| ![Bitcoin details](docs/coin.png) | ![Portfolio](docs/portfolio.png) | ![Tokena on a phone](docs/phone.png) |

## Run it

You need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

The site works without a key. CoinGecko accepts more requests with one: copy `.env.example` to `.env.local` and add a [free demo key](https://www.coingecko.com/en/api). On Vercel, add `COINGECKO_API_KEY` to the environment variables of the project.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run check` | Checks the types and the code, then builds the site. Run it before each push |
| `npm run snapshot` | Updates the saved prices, while `npm run dev` is running |

## How it is organised

```
app/                    Pages and routes
  page.tsx              Markets
  portfolio/page.tsx    Portfolio
  api/coins/[id]/       Details and price history of a coin
  api/market/           The data of the pages as JSON
  opengraph-image.tsx   Picture shown when the site is shared
  globals.css           Colours, corners and fonts of the whole site
components/
  layout/               Header, footer, currency and theme
  market/               Summary, map, most searched coins, list
  coin/                 Details panel and small parts used everywhere
  charts/               Price chart and small lines
  portfolio/            Portfolio page and its form
lib/
  coingecko.ts          The only file that talks to CoinGecko
  treemap.ts            Turns values into tiles
  format.ts             Writes prices and percentages
  storage.ts            Remembers favorites, holdings and currency in the browser
data/snapshot.json      Saved prices, used when CoinGecko does not answer
```

## How it works

**Prices are read on the server.** The key never reaches the browser, and the pages are kept for 2 minutes. A thousand visitors cost CoinGecko the same as one.

**If CoinGecko does not answer**, the live site keeps showing its last good page. In development, and when the site is built, it uses `data/snapshot.json` and says so at the top of the page.

**Amounts are stored in dollars** and converted when they are shown. CoinGecko does not list the CFA franc, so it is computed from the euro at the fixed rate of 655.957.

**Up is blue and down is coral**, not green and red, which many people cannot tell apart. An arrow or a sign always repeats what the colour says.

## Built with

[Next.js 16](https://nextjs.org), [React 19](https://react.dev), [HeroUI 3](https://heroui.com), [Tailwind CSS 4](https://tailwindcss.com), TypeScript and the [CoinGecko API](https://www.coingecko.com/en/api). The map and the charts are written for this project, without a chart library.

## Versions

| Branch | Content |
| --- | --- |
| `main` | The version online |
| `feat-v2` | This version |
| `feat-v1` | The first version, made from a Figma design during a weekly challenge |

## Author

[Prince Ekpinse](https://prince0xdev.vercel.app)
