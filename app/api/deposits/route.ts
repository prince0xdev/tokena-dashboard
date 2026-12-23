import { Refusal, refuseIf } from "@/lib/account/check";
import { getMarket } from "@/lib/coingecko/market";
import { MAX_FRANCS, MIN_FRANCS } from "@/lib/deposit-limits";
import { createPayment, isFedapayReady } from "@/lib/fedapay";
import { PATHS } from "@/lib/routes";
import { customerOf } from "@/lib/server/customer";
import { transaction } from "@/lib/server/db";
import { rememberDeposit } from "@/lib/server/deposits";
import { route } from "@/lib/server/handle";
import { currentUser, hasSession } from "@/lib/server/sessions";

/** Creates a test payment and gives the address of its FedaPay page. */
export const POST = route(async (input, request) => {
  refuseIf(!isFedapayReady(), "depositSetup", 503);
  const francs = input.francs as number;
  refuseIf(!Number.isInteger(francs) || francs < MIN_FRANCS || francs > MAX_FRANCS, "amount");
  // A visitor without an account can also try a deposit. It is then kept in their browser only.
  const member = (await hasSession())
    ? await transaction(async (db) => {
        const userId = await currentUser(db);
        return { userId, customer: await customerOf(db, userId) };
      })
    : null;
  const { rates } = await getMarket();
  const returnTo = new URL(PATHS.deposit, request.url).href;
  const { id, payment_url } = await createPayment(francs, returnTo, member?.customer).catch(
    (error: Error) => {
      console.error(error);
      throw new Refusal("depositSilent", 502);
    },
  );
  const dollars = Math.round((francs / rates.XOF) * 100) / 100;
  if (member) await rememberDeposit(member.userId, String(id), francs, dollars);
  return { id: String(id), url: payment_url, dollars };
});
