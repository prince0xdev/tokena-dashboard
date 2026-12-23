import { lists } from "./lists";
import { money } from "./money";
import { profile } from "./profile";

/**
 * Everything a person can do with their account. Each function takes the account and what the page sent,
 * and gives the account after the change. The API runs them for a member and saves the result, and the
 * browser runs the same ones for a visitor without an account.
 */
export const commands = { ...money, ...profile, ...lists };

export type Command = keyof typeof commands;
export type Input<C extends Command> = Parameters<(typeof commands)[C]>[1];

type Route = [method: "POST" | "PUT" | "PATCH" | "DELETE", path: string];

/** The address of each action in the API. {id} is filled with what the action is about. */
export const ROUTES: Record<Command, Route> = {
  withdraw: ["POST", "/api/withdrawals"],
  payByCard: ["POST", "/api/cards/{id}/payments"],
  settleInvoice: ["POST", "/api/invoices/{id}/payment"],
  changePlan: ["PUT", "/api/account/plan"],
  saveProfile: ["PATCH", "/api/account/profile"],
  saveSettings: ["PATCH", "/api/account/settings"],
  welcome: ["POST", "/api/account/welcome"],
  restart: ["POST", "/api/account/restart"],
  editCard: ["PATCH", "/api/cards/{id}"],
  addInvoice: ["POST", "/api/invoices"],
  readNotices: ["PATCH", "/api/notices"],
  readNotice: ["PATCH", "/api/notices/{id}"],
  deleteNotice: ["DELETE", "/api/notices/{id}"],
  writeTicket: ["POST", "/api/tickets"],
  answerTickets: ["POST", "/api/tickets/answers"],
  mark: ["PUT", "/api/marks/{list}/{id}"],
};
