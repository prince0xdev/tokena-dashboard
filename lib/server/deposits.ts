import "server-only";
import type { PoolClient } from "pg";
import { refuseIf } from "@/lib/account/check";
import { deposited } from "@/lib/demo/actions";
import { subscribeWithFedapay } from "@/lib/demo/plan";
import { isFedapayReady, paymentState } from "@/lib/fedapay";
import { load, save } from "./accounts";
import { transaction } from "./db";

interface Payment {
  id: string;
  francs: number;
  dollars: number;
  /** Set when the payment is for a plan. */
  plan?: { id: string; yearly: boolean };
}

export const rememberDeposit = (userId: string, { id, francs, dollars, plan }: Payment) =>
  transaction((db) =>
    db.query(
      "insert into deposits (id, user_id, francs, dollars, plan, plan_yearly) values ($1, $2, $3, $4, $5, $6)",
      [id, userId, francs, dollars, plan?.id, plan?.yearly],
    ),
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
       where id = $1 and credited_at is null returning dollars::float8, plan, plan_yearly`,
      [id, state],
    );
    if (state !== "paid" || !rows[0]) return { state, account: before };
    const { dollars, plan, plan_yearly: yearly } = rows[0];
    const account = plan
      ? subscribeWithFedapay(before, id, dollars, { id: plan, yearly })
      : deposited(before, id, dollars);
    await save(db, userId, before, account);
    return { state, account };
  });
}

/** The deposits of the last day that are not paid yet. */
export async function waitingDeposits(db: PoolClient, userId: string) {
  if (!isFedapayReady()) return [];
  const { rows } = await db.query<{ id: string }>(
    `select id from deposits where user_id = $1 and state = 'waiting' and created_at > now() - interval '1 day'
     order by created_at desc limit 3`,
    [userId],
  );
  return rows.map(({ id }) => id);
}

export const creditPaid = (userId: string, ids: string[]) =>
  Promise.all(ids.map((id) => checkDeposit(userId, id).catch(console.error)));
