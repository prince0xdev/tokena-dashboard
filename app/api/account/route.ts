import { load } from "@/lib/server/accounts";
import { transaction } from "@/lib/server/db";
import { creditPaid } from "@/lib/server/deposits";
import { route } from "@/lib/server/handle";
import { currentUser } from "@/lib/server/sessions";

/** The account of the person who asks. A deposit paid after they left the site is added first. */
export const GET = route(async () => {
  const userId = await transaction(currentUser);
  await creditPaid(userId);
  return { account: await transaction((db) => load(db, userId)) };
});
