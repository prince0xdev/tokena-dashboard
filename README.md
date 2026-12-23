# Tokena

A financial dashboard with live crypto prices, built from a Figma design.

![The Tokena dashboard](docs/dashboard.png)

**Live site:** https://figma2code-week3-ed2.vercel.app

## What it does

- **Trending.** The coins people search for most today.
- **Market.** The 100 largest coins with their price, 24 hour change, volume, market cap and last 7 days. Search, categories, sorting and pages all work.
- **Coin details.** Press a coin to see its price chart over 1 day, 7 days, 30 days or 1 year, its key figures and its description. Each coin has its own link, such as `/?coin=bitcoin`.
- **Favorites.** Kept in your browser, there is no account.
- **Four currencies.** US dollar, euro, CFA franc and naira.
- **Light and dark themes**, on a computer or a phone.

The balance, the wallet button and John Doe are examples from the design. The other menu pages are not built yet and say so.

| Coin details | Dark theme | Phone |
| --- | --- | --- |
| ![Bitcoin details](docs/coin.png) | ![Dark theme](docs/dark.png) | ![Tokena on a phone](docs/phone.png) |

## Run it

You need Node.js 24.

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
app/
  (dashboard)/          Every page inside the menu and the top bar
    page.tsx            The dashboard, also at /Dashboard
    [section]/          The menu pages that are not built yet
  api/coins/[id]/       Details and price history of a coin
  api/market/           The data of the dashboard as JSON
  globals.css           Colours and corners of the whole site
components/
  layout/               Side menu, top bar, "not ready yet" page
  dashboard/            Balance, trending, search, market table, coin details
  charts/               Price chart and small 7 day lines
lib/
  menu.ts               The entries of the side menu
  coingecko.ts          The only file that talks to CoinGecko
  format.ts             Writes prices
  storage.ts            Remembers favorites and currency in the browser
data/snapshot.json      Saved prices, used when CoinGecko does not answer
```

**To build a menu page**, such as News, create `app/(dashboard)/News/page.tsx`. It replaces the "not ready yet" page by itself.

## How it works

**Prices are read on the server.** The key never reaches the browser, and the page is kept for 2 minutes. A thousand visitors cost CoinGecko the same as one.

**If CoinGecko does not answer**, the live site keeps showing its last good page. In development, and when the site is built, it uses `data/snapshot.json` and says so at the top of the page.

**Amounts are stored in dollars** and converted when they are shown. CoinGecko does not list the CFA franc, so it is computed from the euro at the fixed rate of 655.957.

## Built with

[Next.js 16](https://nextjs.org), [React 19](https://react.dev), [HeroUI 3](https://heroui.com), [Tailwind CSS 4](https://tailwindcss.com), TypeScript and the [CoinGecko API](https://www.coingecko.com/en/api). The charts are written for this project, without a chart library.

## Versions

| Branch | Content |
| --- | --- |
| `main` | The version online |
| `feat-v2` | The dashboard rebuilt with HeroUI |
| `feat-v1` | The first version, made during a weekly Figma to code challenge |

## Author

[Prince Ekpinse](https://prince0xdev.vercel.app)
