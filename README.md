# Tokena

A financial dashboard with live crypto prices, built from a Figma design.

![The Tokena dashboard](docs/dashboard.png)

**Live site:** https://tokena-alpha.vercel.app

## What it does

| Page          | What you can do                                                                             |
| ------------- | ------------------------------------------------------------------------------------------- |
| Sign in       | Sign in or create an account with Google, a wallet or a code sent by email                  |
| Welcome       | Answer 4 questions: the use, the team, the currency and the design of the card              |
| Dashboard     | Follow 100 coins with live prices, search, sort, open a chart, deposit and withdraw         |
| News          | Read, like and save short guides, by topic                                                  |
| Activities    | Search every payment and download the list                                                  |
| Card          | Spin a 3D card by hand, choose one of 4 designs, try a payment, freeze it, change its limit |
| Reports       | See the balance, the income and the spending over 1, 3 or 6 months                          |
| Notifications | Read, filter and delete what happened on the account                                        |
| Billing       | Change the plan                                                                             |
| Invoices      | Create, pay and download invoices                                                           |
| Help Center   | Search the answers or write to the support                                                  |
| Settings      | Change the profile, the alerts, the language, the currency and the theme                    |

**Coin prices are real, the money is a simulation.** The account of John Doe is an example kept in your browser, and the pages share it: a payment on the Card page changes the balance, the activities, the reports and the notifications.

**Deposits and wallets use real services in test mode.** A deposit opens the test page of [FedaPay](https://fedapay.com): the number `0166000001` pays, any other number is refused. Connect Wallet opens [Reown](https://reown.com) with an email, Google, GitHub or a wallet such as MetaMask, on Sepolia, a network where coins are free and worth nothing. After a sign in with Google, GitHub or an email, the account shows the name and the email of the person. John Doe comes back when they sign out.

**Accounts are kept by [Reown Authentication](https://docs.reown.com/cloud/reown-authentication).** The sign in and sign up pages use it with Google, a wallet or a 6 digit code sent by email, so there is no password. Each person then appears in the Reown dashboard, under Authentication. The money stays an example, kept in the browser, and the dashboard stays open to visitors without an account.

**The site speaks English and French.** It starts in the language of the browser, and the button at the top right changes it. A link such as `/fr/Card` opens a page in French.

The site has a light and a dark theme, four currencies (US dollar, euro, CFA franc and naira), and works on a phone.

| Reports                      | Card                   | Spin a 3D card by hand, choose one of 4 designs, try a payment, freeze it, change its limit |
| ---------------------------- | ---------------------- | ------------------------------------------------------------------------------------------- |
| ![Reports](docs/reports.png) | ![Card](docs/card.png) | ![News](docs/news.png)                                                                      |

![The four questions after the sign up](docs/welcome.png)

| Coin details                      | Dark theme                   | Phone                                |
| --------------------------------- | ---------------------------- | ------------------------------------ |
| ![Bitcoin details](docs/coin.png) | ![Dark theme](docs/dark.png) | ![Tokena on a phone](docs/phone.png) |

## Run it

You need Node.js 24.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Two keys can be added. Copy `.env.example` to `.env.local` for your computer, or add them to the environment variables on Vercel. Both stay on the server.

| Key                  | Use                                                                                                         |
| -------------------- | ----------------------------------------------------------------------------------------------------------- |
| `FEDAPAY_SECRET_KEY` | Needed for the deposits. The `sk_sandbox` key of a free [FedaPay test account](https://sandbox.fedapay.com) |
| `COINGECKO_API_KEY`  | Optional. CoinGecko accepts more requests with a [free demo key](https://www.coingecko.com/en/api)          |

The Reown project number in `lib/reown.ts` is public. Replace it with yours, from the [Reown dashboard](https://dashboard.reown.com).

| Command            | What it does                                                                             |
| ------------------ | ---------------------------------------------------------------------------------------- |
| `npm run dev`      | Starts the site for development                                                          |
| `npm run format`   | Gives the code the same layout everywhere                                                |
| `npm run check`    | Checks the types, the layout and the code, then builds the site. Run it before each push |
| `npm run snapshot` | Updates the saved prices, while `npm run dev` is running                                 |

## How it is organised

```
app/
  [lang]/(dashboard)/   One folder per page, with the menu and the top bar
  [lang]/(auth)/        Sign in, sign up and the first questions, without the menu
  api/                  Coin details, price history and market as JSON
  *.css                 Colours, corners and scrollbars of the whole site
components/
  ui/                   Parts used by several pages: panel, table, form, window
  layout/               Side menu and top bar
  charts/               Price chart, bars and small 7 day lines
  dashboard/, news/...  One folder per page
messages/
  en/, fr/              Every text of the site, one file per page, the same files in both languages
data/                   Example account, dates of the articles, prices of the plans, saved prices
lib/
  coingecko/            The only code that talks to CoinGecko
  fedapay.ts            The only code that talks to FedaPay
  reown.ts              The wallet window
  demo/                 The example account: its types, changes and reports
  i18n/                 The language of the visitor, and how texts and dates are written
  menu.ts               The entries of the side menu
  storage.ts            Remembers values in the browser
proxy.ts                Shows each page in the language of the visitor
```

Each code file has 100 lines at most. `npm run check` refuses a longer one.

**The payment card is made with CSS and SVG only.** `lib/card-patterns.ts` draws the engraved patterns with a few formulas, `data/card-designs.ts` gives them their colours, and `app/card.css` holds the 3D. To add a design, add an entry to `data/card-designs.ts`.

**To change the example account**, edit the files in `data/`. **To add a page**, create `app/[lang]/(dashboard)/Name/page.tsx`, add its title to `messages/en/pages.ts` and `messages/fr/pages.ts`, and add it to `lib/menu.ts`.

**To change a text**, edit the same line in `messages/en/` and `messages/fr/`. English is the reference: `npm run check` fails when a French text is missing. **To add a language**, copy `messages/en/`, translate it, then add the language to `messages/index.ts` and `lib/i18n/lang.ts`.

## How it works

**Prices are read on the server.** The key never reaches the browser, and the page is kept for 2 minutes. A thousand visitors cost CoinGecko the same as one.

**A deposit is checked on the server.** The browser asks for a payment, the visitor pays at FedaPay, then the server asks FedaPay for the real state of the payment. The address of the page is not trusted, and a payment is added once only. The code refuses any key that is not a test key.

**The wallet window is loaded on the first click**, so the pages stay light.

**If CoinGecko does not answer**, the live site keeps showing its last good page. In development, and when the site is built, it uses `data/snapshot.json` and says so at the top of the page.

**The browser receives one language only.** Each page is built once per language and the address stays the same. The example account keeps the name of a text and not the text itself, so an old payment or notification follows the language too.

**Amounts are stored in dollars** and converted when they are shown. CoinGecko does not list the CFA franc, so it is computed from the euro at the fixed rate of 655.957.

## Built with

[Next.js 16](https://nextjs.org), [React 19](https://react.dev), [HeroUI 3](https://heroui.com), [Tailwind CSS 4](https://tailwindcss.com), TypeScript, [FedaPay](https://docs.fedapay.com), [Reown AppKit](https://docs.reown.com) and the [CoinGecko API](https://www.coingecko.com/en/api). The charts are written for this project, without a chart library.

## Versions

| Branch    | Content                                                         |
| --------- | --------------------------------------------------------------- |
| `main`    | The version online                                              |
| `feat-v2` | The dashboard rebuilt with HeroUI                               |
| `feat-v1` | The first version, made during a weekly Figma to code challenge |

## Author

[Prince Ekpinse](https://prince0xdev.vercel.app)
