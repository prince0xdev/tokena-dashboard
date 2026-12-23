import "server-only";
import { Pool, type PoolClient } from "pg";
import { Refusal } from "@/lib/account/check";

let pool: Pool | undefined;

/** Vercel adds DATABASE_URL when a Neon database is connected to the project. */
const address = () => process.env.DATABASE_URL || process.env.POSTGRES_URL;
export const isDatabaseReady = () => Boolean(address());

/** Opens a connection ahead, while something else is being waited for. */
export const wakeDatabase = () => transaction((db) => db.query("select 1")).catch(() => {});

/** Runs several requests as one: they are all saved, or none of them. */
export async function transaction<T>(work: (db: PoolClient) => Promise<T>): Promise<T> {
  if (!isDatabaseReady()) throw new Refusal("setup", 503);
  if (!pool) {
    pool = new Pool({
      connectionString: address(),
      max: 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    });
    // A connection closed by the database while it waits must not stop the server.
    pool.on("error", (error) => console.error("Database:", error.message));
  }
  const db = await pool.connect().catch((error: Error) => {
    console.error("Database:", error.message);
    throw new Refusal("database", 503);
  });
  let broken: Error | undefined;
  try {
    await db.query("begin");
    const result = await work(db);
    await db.query("commit");
    return result;
  } catch (error) {
    await db.query("rollback").catch((failure: Error) => (broken = failure));
    throw error;
  } finally {
    db.release(broken);
  }
}
