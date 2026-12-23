"use client";

import { useState } from "react";
import { Button, toast } from "@heroui/react";
import { useTheme } from "next-themes";
import { Choice } from "@/components/ui/Choice";
import { Panel } from "@/components/ui/Panel";
import { Toggle } from "@/components/ui/Toggle";
import { Window } from "@/components/ui/Window";
import { ACCOUNT } from "@/data/account";
import { useCurrency } from "@/lib/currency";
import type { NoticeKind } from "@/lib/demo/types";
import { useDemo } from "@/lib/demo/use-demo";
import { CURRENCIES } from "@/lib/format";
import { Profile } from "./Profile";

const ALERTS: [NoticeKind, string, string][] = [
  ["payments", "Payments", "Deposits, withdrawals, cards and invoices."],
  ["prices", "Prices", "Large moves of the coins you follow."],
  ["news", "News", "New articles."],
  ["security", "Security", "Sign ins, refused payments and support."],
];
const THEMES = { light: "Light", dark: "Dark" };

export function Settings() {
  const [{ alerts, twoStep }, change] = useDemo();
  const [currency, setCurrency] = useCurrency();
  const { resolvedTheme, setTheme } = useTheme();
  const [isResetting, setResetting] = useState(false);
  const [resets, setResets] = useState(0);
  const reset = () => {
    change(() => ACCOUNT);
    setResetting(false);
    setResets(resets + 1);
    toast.success("The account is back to its first state");
  };
  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      {/* The key shows the first profile again after a reset. */}
      <Profile key={resets} />
      <Panel title="Notifications">
        {ALERTS.map(([kind, name, text]) => (
          <Toggle
            key={kind}
            name={name}
            text={text}
            value={alerts[kind]}
            onChange={(on) => change((demo) => ({ ...demo, alerts: { ...demo.alerts, [kind]: on } }))}
          />
        ))}
      </Panel>
      <Panel title="Display" className="space-y-4">
        <Choice label="Currency" options={CURRENCIES} value={currency} onChange={setCurrency} />
        <Choice
          label="Theme"
          options={THEMES}
          value={resolvedTheme === "dark" ? "dark" : "light"}
          onChange={setTheme}
        />
      </Panel>
      <Panel title="Security">
        <Toggle
          name="Sign in with a code"
          text="Ask for a code from your phone as well as the password."
          value={twoStep}
          onChange={(on) => change((demo) => ({ ...demo, twoStep: on }))}
        />
        <Button variant="danger-soft" className="mt-3" onPress={() => setResetting(true)}>
          Start the demo again
        </Button>
      </Panel>
      <Window
        title="Start again?"
        isOpen={isResetting}
        onClose={() => setResetting(false)}
        footer={
          <Button variant="danger" onPress={reset}>
            Start again
          </Button>
        }
      >
        <p>Your payments, invoices, messages and settings of the demo will be erased.</p>
      </Window>
    </div>
  );
}
