import { PLANS, priceOf } from "@/data/plans";
import { find, flag, Refusal, refuseIf } from "@/lib/account/check";
import { getMarket } from "@/lib/coingecko/market";
import { MAX_FRANCS, MIN_FRANCS } from "@/lib/deposit-limits";
import { createPayment, isFedapayReady } from "@/lib/fedapay";
import { PATHS } from "@/lib/routes";
import { customerOf } from "@/lib/server/customer";
import { transaction } from "@/lib/server/db";
import { rememberDeposit } from "@/lib/server/deposits";
import { route, type Fields } from "@/lib/server/handle";
import { currentUser, hasSession } from "@/lib/server/sessions";

/** What is paid: a deposit of the amount that was typed, or a plan at the price of the site. */
function wanted(input: Fields, rate: number) {
  if (input.plan === undefined) {
    const francs = input.francs as number;
    refuseIf(!Number.isInteger(francs) || francs < MIN_FRANCS || francs > MAX_FRANCS, "amount");
    return { francs, dollars: Math.round((francs / rate) * 100) / 100, description: "Tokena test deposit" };
  }
  const plan = find(PLANS, input.plan);
  const yearly = flag(input.yearly);
  refuseIf(plan.price === 0, "input");
  const dollars = priceOf(plan, yearly);
  const description = `Tokena ${plan.id}, ${yearly ? "one year" : "one month"}, test payment`;
  return { francs: Math.round(dollars * rate), dollars, description, plan: { id: plan.id, yearly } };
}

/** Creates a test payment and gives the address of its FedaPay page. */
export const POST = route(async (input, request) => {
  refuseIf(!isFedapayReady(), "depositSetup", 503);
  const { rates } = await getMarket();
  const { description, ...payment } = wanted(input, rates.XOF);
  // A visitor without an account can also try. The payment is then kept in their browser only.
  const member = (await hasSession())
    ? await transaction(async (db) => {
        const userId = await currentUser(db);
        return { userId, customer: await customerOf(db, userId) };
      })
    : null;
  const returnTo = new URL(PATHS.deposit, request.url).href;
  const { id, payment_url } = await createPayment({
    francs: payment.francs,
    description,
    returnTo,
    customer: member?.customer,
  }).catch((error: Error) => {
    console.error(error);
    throw new Refusal("depositSilent", 502);
  });
  if (member) await rememberDeposit(member.userId, { id: String(id), ...payment });
  return { id: String(id), url: payment_url, dollars: payment.dollars, plan: payment.plan };
});
