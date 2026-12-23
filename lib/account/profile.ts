import { ACCOUNT } from "@/data/account";
import { DESIGNS, type DesignId } from "@/data/card-designs";
import { updateCard } from "@/lib/demo/actions";
import type { Demo } from "@/lib/demo/demo";
import type { NoticeKind, PaymentCard, Profile } from "@/lib/demo/types";
import { CURRENCIES } from "@/lib/format";
import { LANGS, type Lang } from "@/lib/i18n/lang";
import { asPhone } from "@/lib/phone";
import type { Currency } from "@/lib/types";
import { find, flag, oneOf, refuseIf, text } from "./check";

export const USES = ["personal", "freelance", "company", "look"] as const;
export const SIZES = ["1", "10", "100", "more"] as const;
export const ALERTS: NoticeKind[] = ["payments", "prices", "news", "security"];
const DESIGN_IDS = Object.keys(DESIGNS) as DesignId[];

/** Only what is given changes. */
interface Settings {
  alert?: NoticeKind;
  on?: boolean;
  twoStep?: boolean;
  currency?: Currency;
  lang?: Lang;
  planCard?: PaymentCard["id"];
}

/** Everything is empty when the questions are skipped. */
interface Answers {
  use?: string;
  team?: string;
  size?: string;
  currency?: Currency;
  design?: DesignId;
}

export const profile = {
  saveProfile(demo: Demo, input: Pick<Profile, "name" | "email" | "phone" | "team">): Demo {
    const email = text(input.email, 200, true);
    refuseIf(email !== "" && !/^\S+@\S+\.\S+$/.test(email), "email");
    const name = text(input.name, 80);
    const team = text(input.team ?? "", 80, true);
    const phone = text(input.phone, 30, true);
    refuseIf(phone !== "" && !asPhone(phone), "phone");
    return { ...demo, profile: { ...demo.profile, name, email, team, phone } };
  },

  saveSettings(demo: Demo, { alert, on, twoStep, currency, lang, planCard }: Settings): Demo {
    const next = { ...demo };
    if (alert !== undefined) next.alerts = { ...demo.alerts, [oneOf(alert, ALERTS)]: flag(on) };
    if (twoStep !== undefined) next.twoStep = flag(twoStep);
    if (currency !== undefined) next.currency = oneOf(currency, CURRENCIES);
    if (lang !== undefined) next.lang = oneOf(lang, LANGS);
    if (planCard !== undefined) next.plan = { ...demo.plan, cardId: find(demo.cards, planCard).id };
    return next;
  },

  welcome(demo: Demo, { use, team, size, currency, design }: Answers): Demo {
    if (use === undefined) return { ...demo, welcomed: true };
    const known = { use: oneOf(use, USES), size: oneOf(size, SIZES), team: text(team, 80) };
    return {
      ...updateCard(demo, demo.cards[0].id, { design: oneOf(design, DESIGN_IDS) }),
      profile: { ...demo.profile, ...known },
      currency: oneOf(currency, CURRENCIES),
      welcomed: true,
    };
  },

  /** The account as it was on the first day. A member keeps their name, language and currency. */
  restart(demo: Demo, _: object): Demo {
    if (!demo.wallet) return ACCOUNT;
    const { wallet, profile, lang, currency, welcomed } = demo;
    return { ...ACCOUNT, wallet, profile, lang, currency, welcomed };
  },
};
