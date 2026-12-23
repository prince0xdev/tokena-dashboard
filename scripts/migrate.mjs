/** Applies the files of db/ that the database does not have yet. Runs before each build on Vercel. */
import { readdir, readFile } from "node:fs/promises";
import pg from "pg";

const { DATABASE_URL_UNPOOLED, DATABASE_URL, POSTGRES_URL } = process.env;
const connectionString = DATABASE_URL_UNPOOLED || DATABASE_URL || POSTGRES_URL;
if (!connectionString) {
  console.log("No DATABASE_URL: accounts are off, the example account still works.");
  process.exit();
}

const folder = new URL("../db/", import.meta.url);
const client = new pg.Client({ connectionString });
await client.connect();
try {
  await client.query("begin");
  // Two builds at the same time wait for each other.
  await client.query("select pg_advisory_xact_lock(727274)");
  await client.query(
    "create table if not exists migrations (name text primary key, done_at timestamptz default now())",
  );
  const { rows } = await client.query("select name from migrations");
  const done = new Set(rows.map(({ name }) => name));
  for (const name of (await readdir(folder)).filter((file) => file.endsWith(".sql")).sort()) {
    if (done.has(name)) continue;
    await client.query(await readFile(new URL(name, folder), "utf8"));
    await client.query("insert into migrations (name) values ($1)", [name]);
    console.log(`Applied ${name}`);
  }
  await client.query("commit");
  console.log("The database is up to date.");
} catch (error) {
  await client.query("rollback");
  throw error;
} finally {
  await client.end();
}
