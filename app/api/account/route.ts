import { load, openedAccount } from "@/lib/server/accounts";
import { isDatabaseReady, transaction } from "@/lib/server/db";
import { creditPaid, waitingDeposits } from "@/lib/server/deposits";
import { route } from "@/lib/server/handle";
import { endSession, hasSession, userOfSession } from "@/lib/server/sessions";

/**
 * The account of the person who asks, or null without a session. Every page asks this when it opens.
 * A deposit paid after they left the site is added first.
 */
export const GET = route(async () => {
  if (!isDatabaseReady() || !(await hasSession())) return { account: null };
  const found = await transaction(async (db) => {
    const userId = await userOfSession(db);
    if (!userId) return void (await endSession(db));
    const deposits = await waitingDeposits(db, userId);
    return { userId, deposits, account: await openedAccount(db, userId) };
  });
  if (!found?.deposits.length) return { account: found?.account ?? null };
  await creditPaid(found.userId, found.deposits);
  return { account: await transaction((db) => load(db, found.userId)) };
});
