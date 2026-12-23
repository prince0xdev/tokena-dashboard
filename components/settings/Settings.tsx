"use client";

import { useState } from "react";
import { Button, toast } from "@heroui/react";
import { useTheme } from "next-themes";
import { Choice } from "@/components/ui/Choice";
import { Panel } from "@/components/ui/Panel";
import { Toggle } from "@/components/ui/Toggle";
import { Window } from "@/components/ui/Window";
import { useCurrency } from "@/lib/currency";
import type { NoticeKind } from "@/lib/demo/types";
import { restart } from "@/lib/demo/restart";
import { useDemo } from "@/lib/demo/use-demo";
import { currencyNames } from "@/lib/format";
import { LANG_NAMES } from "@/lib/i18n/lang";
import { changeLang, useText } from "@/lib/i18n/text";
import { Profile } from "./Profile";

const ALERTS: NoticeKind[] = ["payments", "prices", "news", "security"];

export function Settings() {
  const { lang, t } = useText();
  const texts = t.settings;
  const [{ alerts, twoStep, wallet }, change] = useDemo();
  const [currency, setCurrency] = useCurrency();
  const { resolvedTheme, setTheme } = useTheme();
  const [isResetting, setResetting] = useState(false);
  const [resets, setResets] = useState(0);
  const reset = () => {
    change(restart);
    setResetting(false);
    setResets(resets + 1);
    toast.success(texts.restarted);
  };
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {/* The key shows the new profile after a reset or a sign in. */}
      <Profile key={`${resets} ${wallet?.email}`} />
      <Panel title={texts.notifications}>
        {ALERTS.map((kind) => (
          <Toggle
            key={kind}
            {...texts.alerts[kind]}
            value={alerts[kind]}
            onChange={(on) => change((demo) => ({ ...demo, alerts: { ...demo.alerts, [kind]: on } }))}
          />
        ))}
      </Panel>
      <Panel title={texts.display} className="space-y-4">
        <Choice label={t.common.language} options={LANG_NAMES} value={lang} onChange={changeLang} />
        <Choice
          label={t.common.currency}
          options={currencyNames(t)}
          value={currency}
          onChange={setCurrency}
        />
        <Choice
          label={texts.theme}
          options={texts.themes}
          value={resolvedTheme === "dark" ? "dark" : "light"}
          onChange={setTheme}
        />
      </Panel>
      <Panel title={texts.security}>
        <Toggle
          name={texts.code}
          text={texts.codeText}
          value={twoStep}
          onChange={(on) => change((demo) => ({ ...demo, twoStep: on }))}
        />
        <Button variant="danger-soft" className="mt-3" onPress={() => setResetting(true)}>
          {texts.restart}
        </Button>
      </Panel>
      <Window
        title={texts.restartTitle}
        isOpen={isResetting}
        onClose={() => setResetting(false)}
        footer={
          <Button variant="danger" onPress={reset}>
            {texts.restartConfirm}
          </Button>
        }
      >
        <p>{texts.restartText}</p>
      </Window>
    </div>
  );
}
