import { refuseIf, text } from "@/lib/account/check";
import { CURRENCIES } from "@/lib/format";
import { asLang } from "@/lib/i18n/lang";
import { openAccount, openedAccount } from "@/lib/server/accounts";
import { isDatabaseReady, transaction, wakeDatabase } from "@/lib/server/db";
import { route } from "@/lib/server/handle";
import { nameOf } from "@/lib/server/names";
import { personOf } from "@/lib/server/reown";
import { endSession, startSession } from "@/lib/server/sessions";

/** Signs in with the token of Reown. The first time, this also creates the account. */
export const POST = route(async (input, request) => {
  refuseIf(!isDatabaseReady(), "setup", 503);
  const token = text(input.token, 4_000);
  // Reown checks the address. The name and the email are only what the account shows.
  const typed = text(input.name ?? "", 80, true);
  const [person] = await Promise.all([personOf(token, request.headers.get("host") ?? ""), wakeDatabase()]);
  const email = person.email ?? text(input.email ?? "", 200, true);
  return transaction(async (db) => {
    const { address } = person;
    const name = nameOf(typed, email, address).slice(0, 80);
    // A new account starts with what the person had chosen before.
    const lang = asLang(String(input.lang));
    const currency = CURRENCIES.find((id) => id === input.currency) ?? "USD";
    const { userId, isNew } = await openAccount(db, { address, name, email, lang, currency });
    await endSession(db);
    await startSession(db, userId);
    return { account: await openedAccount(db, userId), isNew };
  });
});

export const DELETE = route(() =>
  transaction(async (db) => {
    await endSession(db);
    return {};
  }),
);
