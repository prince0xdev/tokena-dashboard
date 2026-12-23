import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { Refusal, refuseIf } from "@/lib/account/check";
import { commands, type Command } from "@/lib/account/commands";
import type { Demo } from "@/lib/demo/demo";
import { load, save } from "./accounts";
import { transaction } from "./db";
import { currentUser } from "./sessions";

interface Context {
  params: Promise<Record<string, string>>;
}
export type Fields = Record<string, unknown>;

/** No answer is kept by a browser or a server on the way: each one is about one person. */
const reply = (answer: object, status = 200) =>
  answer instanceof Response
    ? answer
    : NextResponse.json(answer, { status, headers: { "cache-control": "no-store" } });

/** Wraps a route: reads what is sent, and turns every failure into { error: code } with its status. */
export const route =
  (work: (input: Fields, request: NextRequest) => Promise<object>) =>
  async (request: NextRequest, { params }: Context) => {
    try {
      const origin = request.headers.get("origin");
      refuseIf(origin !== null && URL.parse(origin)?.host !== request.headers.get("host"), "input", 403);
      const sent: unknown = request.method === "GET" ? {} : JSON.parse((await request.text()) || "{}");
      refuseIf(typeof sent !== "object" || sent === null || Array.isArray(sent), "input");
      const answer = await work({ ...(sent as Fields), ...(await params) }, request);
      return reply(answer);
    } catch (error) {
      if (error instanceof Refusal) return reply({ error: error.code }, error.status);
      if (error instanceof SyntaxError) return reply({ error: "input" }, 400);
      console.error(error);
      return reply({ error: "notSaved" }, 500);
    }
  };

/** Changes the account of the person who asks. Two changes at the same time are made one after the other. */
export const change = (edit: (demo: Demo) => Demo) =>
  transaction(async (db) => {
    const userId = await currentUser(db);
    const before = await load(db, userId, true);
    const after = edit(before);
    if (after !== before) await save(db, userId, before, after);
    return after;
  });

/** The route of one action of lib/account/commands.ts. It answers with the whole account. */
export const command = (name: Command) =>
  route(async (input) => ({ account: await change((demo) => commands[name](demo, input as never)) }));
