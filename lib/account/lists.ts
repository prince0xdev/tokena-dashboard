import { DESIGNS, type DesignId } from "@/data/card-designs";
import { addInvoice, newId, notify, updateCard } from "@/lib/demo/actions";
import { daysAgo } from "@/lib/demo/days";
import type { Demo } from "@/lib/demo/demo";
import { PATHS } from "@/lib/routes";
import { dollars, find, flag, oneOf, refuseIf, text } from "./check";

export const DELAYS = ["7", "15", "30"] as const;
export const LIMITS = { min: 5_000, max: 200_000 };
const MARKS = { coins: "favorites", likes: "likedNews", saved: "savedNews" } as const;
export type MarkList = keyof typeof MARKS;

export const lists = {
  editCard(
    demo: Demo,
    input: { id: string; design?: DesignId; frozen?: boolean; online?: boolean; limit?: number },
  ): Demo {
    const card = { ...find(demo.cards, input.id) };
    if (input.design !== undefined) card.design = oneOf(input.design, Object.keys(DESIGNS) as DesignId[]);
    if (input.frozen !== undefined) card.frozen = flag(input.frozen);
    if (input.online !== undefined) card.online = flag(input.online);
    if (input.limit !== undefined) {
      const limit = dollars(input.limit);
      refuseIf(limit < LIMITS.min || limit > LIMITS.max || limit % 1 !== 0, "amount");
      card.limit = limit;
    }
    return updateCard(demo, card.id, card);
  },

  addInvoice(
    demo: Demo,
    input: { client: string; subject: string; amount: number; delay: (typeof DELAYS)[number] },
  ): Demo {
    return addInvoice(demo, {
      client: text(input.client, 80),
      subject: text(input.subject, 120),
      amount: dollars(input.amount),
      way: "sent",
      due: daysAgo(-Number(oneOf(input.delay, DELAYS))),
      paid: false,
    });
  },

  readNotices: (demo: Demo, _: object): Demo => ({
    ...demo,
    notices: demo.notices.map((notice) => ({ ...notice, read: true })),
  }),

  readNotice(demo: Demo, input: { id: string }): Demo {
    const { id } = find(demo.notices, input.id);
    return {
      ...demo,
      notices: demo.notices.map((item) => (item.id === id ? { ...item, read: true } : item)),
    };
  },

  deleteNotice: (demo: Demo, input: { id: string }): Demo => ({
    ...demo,
    notices: demo.notices.filter(({ id }) => id !== input.id),
  }),

  /** The answer of the support team is automatic: it comes with the second action. */
  writeTicket(demo: Demo, input: { subject: string; message: string }): Demo {
    const ticket = { subject: text(input.subject, 120), message: text(input.message, 2_000) };
    return {
      ...demo,
      tickets: [{ id: newId(), date: new Date().toISOString(), ...ticket }, ...demo.tickets],
    };
  },

  answerTickets(demo: Demo, _: object): Demo {
    let next: Demo = { ...demo, tickets: demo.tickets.map((ticket) => ({ ...ticket, answered: true })) };
    for (const { answered, subject } of demo.tickets)
      if (!answered)
        next = notify(next, {
          kind: "security",
          note: "answered",
          values: { subject },
          href: PATHS.help,
        });
    return next;
  },

  /** Adds a coin or an article to a list, or takes it out. */
  mark(demo: Demo, input: { list: MarkList; id: string; on: boolean }): Demo {
    const name = MARKS[oneOf(input.list, Object.keys(MARKS) as MarkList[])];
    const id = text(input.id, 80);
    const others = demo[name].filter((other) => other !== id);
    refuseIf(others.length >= 500, "tooMany");
    return { ...demo, [name]: flag(input.on) ? [...others, id] : others };
  },
};
