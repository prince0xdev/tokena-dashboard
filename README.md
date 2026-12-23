# Tokena

A financial dashboard with live crypto prices, built from a Figma design.

![The Tokena dashboard](docs/dashboard.png)

**Live site:** https://tokena-alpha.vercel.app

## What it does

| Page          | What you can do                                                                                    |
| ------------- | -------------------------------------------------------------------------------------------------- |
| Sign in       | Sign in or create an account with Google, a wallet or a code sent by email                         |
| Welcome       | Answer 4 questions: the use, the team, the currency and the design of the card                     |
| Dashboard     | Follow 100 coins with live prices, search, sort, open a chart, see your card, deposit and withdraw |
| News          | Read, like and save short guides, by topic                                                         |
| Activities    | Search every payment and download the list                                                         |
| Card          | Spin a 3D card by hand, choose one of 4 designs, try a payment, freeze it, change its limit        |
| Reports       | See the balance, the income and the spending over 1, 3 or 6 months                                 |
| Notifications | Read, filter and delete what happened on the account                                               |
| Billing       | Change the plan                                                                                    |
| Invoices      | Create and pay invoices, download them as PDF                                                      |
| Help Center   | Search the answers or write to the support                                                         |
| Settings      | Change the profile, the alerts, the language, the currency and the theme                           |

**Coin prices are real, the money is a simulation.** A visitor sees an example account with money, payments and invoices. A member has their own account, which starts at zero and fills with test deposits. The pages share it: a payment on the Card page changes the balance, the activities, the reports and the notifications.

**Everything a member does is saved in a Postgres database**, from the first questions to the last notification, so the account is the same on every device. A visitor can also try the whole site without an account: the example of John Doe is then kept in their browser only.

**People sign in with [Reown Authentication](https://docs.reown.com/cloud/reown-authentication)**, with Google, a wallet or a 6 digit code sent by email, so there is no password. Wallets are on Sepolia, a network where coins are free and worth nothing.

**Deposits use a real service in test mode.** A deposit opens the test page of [FedaPay](https://fedapay.com): the number `0166000001` pays, any other number is refused.

**The site speaks English and French.** It starts in the language of the browser, and the button at the top right changes it. The choice is remembered, like the currency. A link such as `/fr/card` opens a page in French.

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

The site works at once with the example account. Three keys turn on the rest. Copy `.env.example` to `.env.local` for your computer, or add them to the environment variables on Vercel. They stay on the server.

| Key                  | Use                                                                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`       | Needed for the accounts. The address of a Postgres database, added by Vercel when a [Neon](https://neon.com) database is connected |
| `FEDAPAY_SECRET_KEY` | Needed for the deposits. The `sk_sandbox` key of a free [FedaPay test account](https://sandbox.fedapay.com)                        |
| `COINGECKO_API_KEY`  | Optional. CoinGecko accepts more requests with a [free demo key](https://www.coingecko.com/en/api)                                 |

With a database, run `npm run migrate` once to create the tables. On Vercel this is done before each build.

The Reown project number in `lib/reown-project.ts` is public. Replace it with yours, from the [Reown dashboard](https://dashboard.reown.com). There, turn on Reown Authentication and add the address of your site to the allowed domains.

| Command            | What it does                                                                             |
| ------------------ | ---------------------------------------------------------------------------------------- |
| `npm run dev`      | Starts the site for development                                                          |
| `npm run format`   | Gives the code the same layout everywhere                                                |
| `npm run check`    | Checks the types, the layout and the code, then builds the site. Run it before each push |
| `npm run migrate`  | Brings the tables of the database up to date                                             |
| `npm run snapshot` | Updates the saved prices, while `npm run dev` is running                                 |

## How it is organised

```
app/
  [lang]/(dashboard)/   One folder per page, with the menu and the top bar
  [lang]/(auth)/        Sign in, sign up and the first questions, without the menu
  api/                  Everything the pages read or save, as JSON
  *.css                 Colours, corners and scrollbars of the whole site
components/
  ui/                   Parts used by several pages: panel, table, form, window
  layout/               Side menu and top bar
  charts/               Price chart, bars and small 7 day lines
  dashboard/, news/...  One folder per page
messages/
  en/, fr/              Every text of the site, one file per page, the same files in both languages
db/                     The tables of the database, one SQL file per change
data/                   Example account, dates of the articles, prices of the plans, saved prices
lib/
  account/              What people can do with their account, and how the pages send it to the API
  server/               The database, the sessions and the common part of the routes
  coingecko/            The only code that talks to CoinGecko
  fedapay.ts            The only code that talks to FedaPay
  reown.ts              The wallet window
  demo/                 The example account: its types, changes and reports
  i18n/                 The language of the visitor, with i18next
  stores/               The Zustand stores: the account, the currency, the deposit being paid
  menu.ts               The entries of the side menu
  routes.ts             The address of every page
proxy.ts                Shows each page in the language of the visitor
```

Each code file has 100 lines at most. `npm run check` refuses a longer one.

**The payment card is made with CSS and SVG only.** `lib/card-patterns.ts` draws the engraved patterns with a few formulas, `data/card-designs.ts` gives them their colours, and `app/card.css` holds the 3D. To add a design, add an entry to `data/card-designs.ts`.

**To change the example account**, edit the files in `data/`. **To add a page**, create `app/[lang]/(dashboard)/name/page.tsx`, add its address to `lib/routes.ts`, add its title to `messages/en/pages.ts` and `messages/fr/pages.ts`, and add it to `lib/menu.ts`.

**To change a text**, edit the same line in `messages/en/` and `messages/fr/`. A component reads it with `t("card.freeze")`. English is the reference: `npm run check` fails when a French text is missing, or when a name does not exist. **To add a language**, copy `messages/en/`, translate it, then add the language to `messages/index.ts` and `lib/i18n/lang.ts`.

## The API

The pages never touch the database. They ask the routes in `app/api/`, which check who is asking and what is sent.

| Route                                                    | Use                                                        |
| -------------------------------------------------------- | ---------------------------------------------------------- |
| `POST` `DELETE /api/session`                             | Sign in with the proof given by Reown, sign out            |
| `GET /api/account`                                       | Read the account, or `null` without a session              |
| `PATCH /api/account/profile` and `/settings`             | Change the profile, the alerts, the language, the currency |
| `GET` `PUT` `DELETE /api/account/photo`                  | Read, change or remove the profile photo                   |
| `POST /api/account/welcome` and `/restart`               | Save the first questions, start again from the example     |
| `PUT /api/account/plan`                                  | Pay a plan with the balance, or stop it                    |
| `POST /api/withdrawals`                                  | Withdraw                                                   |
| `POST /api/deposits` and `/api/deposits/[id]`            | Start a deposit or pay a plan, check it at FedaPay         |
| `PATCH /api/cards/[id]`, `POST /api/cards/[id]/payments` | Change a card, pay with it                                 |
| `POST /api/invoices` and `/api/invoices/[id]/payment`    | Create an invoice, pay it                                  |
| `PATCH /api/notices`, `PATCH` `DELETE /api/notices/[id]` | Read and delete notifications                              |
| `POST /api/tickets` and `/api/tickets/answers`           | Write to the support, receive the automatic answer         |
| `PUT /api/marks/[list]/[id]`                             | Star a coin, like or save an article                       |
| `GET /api/market` and `/api/coins/[id]`                  | Read the prices                                            |

A change answers with the whole account. A failure answers with a code such as `{ "error": "lowBalance" }`, and the page shows the text of `messages/*/errors.ts` in the right language.

## How it works

**One rule, two places.** `lib/account/commands.ts` lists every action with its checks. The API runs it for a member and saves the result. The browser runs the same code for a visitor without an account.

**Nothing is saved by half.** Each change is one database transaction, and two changes to the same account wait for each other, so two payments at the same moment cannot spend the same money.

**The server asks Reown who is signing in.** What the browser says is not trusted. The session is then a cookie that the pages cannot read, and the database keeps only its fingerprint.

**Nothing shows before the API has said who is here.** Each page has a skeleton of its own layout in `components/skeletons/`, so the account of someone else never appears. `components/ui/Button.tsx` shows a loader by itself when what it does takes time: give it a function that returns a promise.

**Small changes show at once** and go back if they cannot be saved. When money moves, the page waits for the answer.

**Prices are read on the server.** The key never reaches the browser, and the page is kept for 2 minutes. A thousand visitors cost CoinGecko the same as one.

**The cookie alone decides who is signed in.** Each page asks the API who it belongs to when it opens, so the account comes back even in a browser that has lost its own copy. When Reown loses a connection by itself, nobody is signed out.

**A new member completes their profile once.** The name, the email and the phone number are saved, then sent to FedaPay with each deposit, so that its page is already filled. A profile photo is cut to 256 by 256 pixels in the browser, which also removes where it was taken, and only its owner can read it.

**A plan is paid for a month or a year**, with the Tokena balance or with mobile money at FedaPay. With the balance it renews by itself at the end, the first time the account is opened after that date. Mobile money cannot be taken without the person, so each period is paid by hand. Without a payment, or once stopped, the free plan follows. The server decides the price.

**A deposit is checked on the server.** The browser asks for a payment, the visitor pays at FedaPay, then the server asks FedaPay for the real state of the payment. The address of the page is not trusted, and a payment is added once only. The code refuses any key that is not a test key.

**The wallet window is loaded on the first click**, so the pages stay light.

**If CoinGecko does not answer**, the live site keeps showing its last good page. In development, and when the site is built, it uses `data/snapshot.json` and says so at the top of the page.

**The browser receives one language only.** Each page is built once per language and the address stays the same. The example account keeps the name of a text and not the text itself, so an old payment or notification follows the language too.

**Choices are remembered.** The language is a cookie set by the server for a year, so the first page already comes in the right one. The currency is in a Zustand store kept in the browser. Both go into the account of a member, and a new account starts with what the person had chosen before.

**Addresses are in lower case**, such as `/help-center`. The old ones, such as `/HelpCenter`, lead to the new ones.

**Amounts are stored in dollars** and converted when they are shown. CoinGecko does not list the CFA franc, so it is computed from the euro at the fixed rate of 655.957.

## Built with

[Next.js 16](https://nextjs.org), [React 19](https://react.dev), [HeroUI 3](https://heroui.com), [Tailwind CSS 4](https://tailwindcss.com), TypeScript, [i18next](https://www.i18next.com), [Zustand](https://zustand.docs.pmnd.rs), [FedaPay](https://docs.fedapay.com), [Reown AppKit](https://docs.reown.com) and the [CoinGecko API](https://www.coingecko.com/en/api). The charts are written for this project, without a chart library.

## Versions

| Branch    | Content                                                         |
| --------- | --------------------------------------------------------------- |
| `main`    | The version online                                              |
| `feat-v2` | The dashboard rebuilt with HeroUI                               |
| `feat-v1` | The first version, made during a weekly Figma to code challenge |

## Author

[Prince Ekpinse](https://prince0xdev.vercel.app)
