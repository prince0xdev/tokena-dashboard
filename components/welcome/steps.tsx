import { BriefcaseBusiness, Building2, Eye, User, UserRound, Users, UsersRound } from "lucide-react";
import { BigField } from "@/components/auth/BigField";
import { CURRENCIES } from "@/lib/format";
import { useText } from "@/lib/i18n/text";
import type { Currency } from "@/lib/types";
import type { StepProps } from "./answers";
import { CardStep } from "./CardStep";
import { OptionList } from "./OptionList";

/** The names of the choices are in messages/. */
const USES = [
  { id: "personal", icon: <User /> },
  { id: "freelance", icon: <BriefcaseBusiness /> },
  { id: "company", icon: <Building2 /> },
  { id: "look", icon: <Eye /> },
] as const;

const SIZES = [
  { id: "1", icon: <UserRound /> },
  { id: "10", icon: <Users /> },
  { id: "100", icon: <UsersRound /> },
  { id: "more", icon: <Building2 /> },
] as const;
const SIGNS: Record<Currency, string> = { USD: "$", EUR: "€", XOF: "F", NGN: "₦" };

function UseStep({ answers, onChange }: StepProps) {
  const texts = useText().t.auth;
  return (
    <OptionList
      label={texts.use}
      hideLabel
      options={USES.map((use) => ({ ...use, name: texts.uses[use.id] }))}
      value={answers.use}
      onChange={(use) => onChange({ use })}
    />
  );
}

function TeamStep({ answers, onChange }: StepProps) {
  const texts = useText().t.auth;
  return (
    <>
      <BigField label={texts.teamName} value={answers.team} onChange={(team) => onChange({ team })} />
      <OptionList
        label={texts.teamSize}
        options={SIZES.map((size) => ({ ...size, name: texts.sizes[size.id] }))}
        value={answers.size}
        onChange={(size) => onChange({ size })}
      />
    </>
  );
}

function CurrencyStep({ answers, onChange }: StepProps) {
  const { currency, currencies } = useText().t.common;
  const options = CURRENCIES.map((id) => ({
    id,
    name: currencies[id],
    icon: <span className="flex w-6 justify-center text-xl font-semibold">{SIGNS[id]}</span>,
  }));
  return (
    <OptionList
      label={currency}
      hideLabel
      options={options}
      value={answers.currency}
      onChange={(id) => onChange({ currency: id as Currency })}
    />
  );
}

/** The questions, in order. `needs` names the answers without which Continue stays off. */
export const STEPS = [
  { id: "use", needs: ["use"], Content: UseStep },
  { id: "team", needs: ["team", "size"], Content: TeamStep },
  { id: "currency", needs: ["currency"], Content: CurrencyStep },
  { id: "card", needs: ["design"], Content: CardStep },
] as const;
