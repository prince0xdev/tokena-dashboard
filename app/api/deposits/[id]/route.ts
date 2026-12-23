import { refuseIf } from "@/lib/account/check";
import { isFedapayReady, paymentState } from "@/lib/fedapay";
import { transaction } from "@/lib/server/db";
import { checkDeposit } from "@/lib/server/deposits";
import { route } from "@/lib/server/handle";
import { currentUser, hasSession } from "@/lib/server/sessions";

/** Asks FedaPay for the state of a payment. The one in the address of the page could be made up. */
export const POST = route(async (input) => {
  const id = String(input.id);
  refuseIf(!/^\d{1,12}$/.test(id) || !isFedapayReady(), "missing", 404);
  if (await hasSession()) return checkDeposit(await transaction(currentUser), id);
  return { state: await paymentState(id) };
});
