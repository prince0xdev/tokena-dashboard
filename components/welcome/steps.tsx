import { BriefcaseBusiness, Building2, Eye, User, UserRound, Users, UsersRound } from "lucide-react";
import { BigField } from "@/components/auth/BigField";
import { CURRENCIES } from "@/lib/format";
import type { Currency } from "@/lib/types";
import type { StepProps } from "./answers";
import { CardStep } from "./CardStep";
import { OptionList } from "./OptionList";

const USES = [
  { id: "personal", name: "For my own money", icon: <User /> },
  { id: "freelance", name: "For my freelance work", icon: <BriefcaseBusiness /> },
  { id: "company", name: "For my company", icon: <Building2 /> },
  { id: "look", name: "I am just looking around", icon: <Eye /> },
];

const SIZES = [
  { id: "1", name: "Just me", icon: <UserRound /> },
  { id: "10", name: "2 to 10", icon: <Users /> },
  { id: "100", name: "11 to 100", icon: <UsersRound /> },
  { id: "more", name: "More than 100", icon: <Building2 /> },
];

const SIGNS: Record<Currency, string> = { USD: "$", EUR: "€", XOF: "F", NGN: "₦" };
const MONEY = Object.entries(CURRENCIES).map(([id, name]) => ({
  id,
  name: name.split(", ")[1],
  icon: <span className="flex w-6 justify-center text-xl font-semibold">{SIGNS[id as Currency]}</span>,
}));

function UseStep({ answers, onChange }: StepProps) {
  return (
    <OptionList
      label="Use"
      hideLabel
      options={USES}
      value={answers.use}
      onChange={(use) => onChange({ use })}
    />
  );
}

function TeamStep({ answers, onChange }: StepProps) {
  return (
    <>
      <BigField label="Team name" value={answers.team} onChange={(team) => onChange({ team })} />
      <OptionList
        label="How big is your team?"
        options={SIZES}
        value={answers.size}
        onChange={(size) => onChange({ size })}
      />
    </>
  );
}

function CurrencyStep({ answers, onChange }: StepProps) {
  return (
    <OptionList
      label="Currency"
      hideLabel
      options={MONEY}
      value={answers.currency}
      onChange={(currency) => onChange({ currency: currency as Currency })}
    />
  );
}

/** The questions, in order. `needs` names the answers without which Continue stays off. */
export const STEPS = [
  { title: "How will you use Tokena?", needs: ["use"], Content: UseStep },
  { title: "How would you name your team?", needs: ["team", "size"], Content: TeamStep },
  { title: "Which currency do you use?", needs: ["currency"], Content: CurrencyStep },
  { title: "Choose your card", needs: ["design"], Content: CardStep },
] as const;
