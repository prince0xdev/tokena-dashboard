import "server-only";
import type { PoolClient } from "pg";
import { ACCOUNT } from "@/data/account";
import { Refusal } from "@/lib/account/check";
import type { Demo } from "@/lib/demo/demo";
import { renewPlan } from "@/lib/demo/plan";
import type { Lang } from "@/lib/i18n/lang";
import type { Currency } from "@/lib/types";
import { readUser, TABLES, writeUser, type TableName } from "./rows";

const NAMES = Object.keys(TABLES) as TableName[];
type Item = { id: string };
/** Each list has its own type. Here they are only read and written, whatever they hold. */
const writeTo = (name: TableName) => TABLES[name].write as unknown as (item: Item) => Item;

/** Reads an account. While a change is made, nobody else can change the same one. */
export async function load(db: PoolClient, userId: string, isChanging = false): Promise<Demo> {
  const { rows } = await db.query(
    `select to_jsonb(u) as "user" from users u where id = $1 ${isChanging ? "for update" : ""}`,
    [userId],
  );
  if (!rows[0]) throw new Refusal("signedOut", 401);
  const lists = NAMES.map((name) => {
    const order = name === "cards" ? "t.id" : "t.date desc, t.id";
    return `(select coalesce(jsonb_agg(to_jsonb(t) - 'user_id' order by ${order}), '[]') from ${name} t where user_id = $1) as ${name}`;
  });
  const found = (await db.query(`select ${lists.join(", ")}`, [userId])).rows[0];
  const read = Object.fromEntries(NAMES.map((name) => [name, found[name].map(TABLES[name].read)]));
  return { ...readUser(rows[0].user), ...read } as Demo;
}

/** Writes what is different between two states of an account, and nothing else. */
export async function save(db: PoolClient, userId: string, before: Demo | null, after: Demo) {
  const user = writeUser(after);
  const columns = Object.keys(user);
  await db.query(
    `update users set (${columns}, last_seen_at) = (select ${columns}, now() from jsonb_populate_record(null::users, $2)) where id = $1`,
    [userId, JSON.stringify(user)],
  );
  for (const name of NAMES) {
    const write = writeTo(name);
    const old = new Map((before?.[name] ?? []).map((item) => [item.id, JSON.stringify(write(item))]));
    const rows = after[name].map(write);
    const changed = rows.filter((row) => old.get(row.id) !== JSON.stringify(row));
    const kept = new Set(rows.map(({ id }) => id));
    const gone = [...old.keys()].filter((id) => !kept.has(id));
    if (gone.length)
      await db.query(`delete from ${name} where user_id = $1 and id = any($2)`, [userId, gone]);
    if (!changed.length) continue;
    const fields = Object.keys(changed[0]);
    await db.query(
      `insert into ${name} (user_id, ${fields}) select $1, ${fields} from jsonb_populate_recordset(null::${name}, $2)
       on conflict (user_id, id) do update set ${fields.map((field) => `${field} = excluded.${field}`)}`,
      [userId, JSON.stringify(changed)],
    );
  }
}

/** Reads an account when someone opens the site: this is when a plan that is over is renewed or ended. */
export async function openedAccount(db: PoolClient, userId: string) {
  const account = await load(db, userId);
  if (renewPlan(account) === account) return account;
  const before = await load(db, userId, true);
  const after = renewPlan(before);
  if (after !== before) await save(db, userId, before, after);
  return after;
}

/** Gives the account of an address. A new one starts with a copy of the example account. */
export async function openAccount(
  db: PoolClient,
  person: { address: string; name: string; email: string; lang: Lang; currency: Currency },
) {
  const { address, name, email, lang, currency } = person;
  const start: Demo = {
    ...ACCOUNT,
    profile: { name, email, phone: "" },
    lang,
    currency,
    wallet: { address },
  };
  const user = { ...writeUser(start), address };
  const columns = Object.keys(user);
  const added = await db.query(
    `insert into users (${columns}) select ${columns} from jsonb_populate_record(null::users, $1)
     on conflict (lower(address)) do nothing returning id`,
    [JSON.stringify(user)],
  );
  if (added.rows[0]) await save(db, added.rows[0].id, null, start);
  const { rows } = await db.query("select id from users where lower(address) = lower($1)", [address]);
  return { userId: rows[0].id as string, isNew: Boolean(added.rows[0]) };
}
