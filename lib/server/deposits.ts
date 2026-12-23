import "server-only";
import { refuseIf } from "@/lib/account/check";
import { deposited } from "@/lib/demo/actions";
import { isFedapayReady, paymentState } from "@/lib/fedapay";
import { load, save } from "./accounts";
import { transaction } from "./db";

export const rememberDeposit = (userId: string, id: string, francs: number, dollars: number) =>
  transaction((db) =>
    db.query("insert into deposits (id, user_id, francs, dollars) values ($1, $2, $3, $4)", [
      id,
      userId,
      francs,
      dollars,
    ]),
  );

/** Asks FedaPay about a deposit and adds the money if it is paid. It is never added twice. */
export async function checkDeposit(userId: string, id: string) {
  await transaction(async (db) => {
    const { rowCount } = await db.query("select 1 from deposits where id = $1 and user_id = $2", [
      id,
      userId,
    ]);
    refuseIf(!rowCount, "missing", 404);
  });
  const state = await paymentState(id);
  return transaction(async (db) => {
    const before = await load(db, userId, true);
    const { rows } = await db.query(
      `update deposits set state = $2, credited_at = case when $2 = 'paid' then now() end
       where id = $1 and credited_at is null returning dollars::float8`,
      [id, state],
    );
    if (state !== "paid" || !rows[0]) return { state, account: before };
    const account = deposited(before, id, rows[0].dollars);
    await save(db, userId, before, account);
    return { state, account };
  });
}

/** Looks at the deposits of the last day that were still waiting. */
export async function creditPaid(userId: string) {
  if (!isFedapayReady()) return;
  const { rows } = await transaction((db) =>
    db.query<{ id: string }>(
      `select id from deposits where user_id = $1 and state = 'waiting' and created_at > now() - interval '1 day'
       order by created_at desc limit 3`,
      [userId],
    ),
  );
  await Promise.all(rows.map(({ id }) => checkDeposit(userId, id).catch(console.error)));
}
