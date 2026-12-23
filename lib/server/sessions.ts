import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import type { PoolClient } from "pg";
import { Refusal } from "@/lib/account/check";

const COOKIE = "session";
const DAYS = 30;
const hash = (token: string) => createHash("sha256").update(token).digest("hex");

/** The cookie cannot be read by the pages, and other sites cannot send it. */
export async function startSession(db: PoolClient, userId: string) {
  const token = randomBytes(32).toString("base64url");
  await db.query("delete from sessions where expires_at < now()");
  await db.query(
    "insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + make_interval(days => $3))",
    [hash(token), userId, DAYS],
  );
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DAYS * 86_400,
  });
}

export const hasSession = async () => (await cookies()).has(COOKIE);

export async function userOfSession(db: PoolClient): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const { rows } = await db.query(
    "select user_id from sessions where token_hash = $1 and expires_at > now()",
    [hash(token)],
  );
  return rows[0]?.user_id ?? null;
}

/** The person who asks, or a refusal when their session is over. */
export async function currentUser(db: PoolClient): Promise<string> {
  const userId = await userOfSession(db);
  if (!userId) throw new Refusal("signedOut", 401);
  return userId;
}

export async function endSession(db: PoolClient) {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db.query("delete from sessions where token_hash = $1", [hash(token)]);
  jar.delete(COOKIE);
}
