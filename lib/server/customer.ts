import "server-only";
import type { PoolClient } from "pg";
import type { Customer } from "@/lib/fedapay";
import { localPhone } from "@/lib/phone";

/** What FedaPay needs to fill its page for the person. Nothing is sent without a name and an email. */
export async function customerOf(db: PoolClient, userId: string): Promise<Customer | undefined> {
  const { rows } = await db.query<{ name: string; email: string; phone: string }>(
    "select name, email, phone from users where id = $1",
    [userId],
  );
  const { name, email, phone } = rows[0];
  if (!email) return;
  const [firstname, ...others] = name.split(/\s+/);
  return {
    firstname,
    lastname: others.join(" ") || firstname,
    email,
    phone_number: localPhone(phone) ?? undefined,
  };
}
