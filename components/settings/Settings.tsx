"use client";

import { useState } from "react";
import { Button, toast } from "@heroui/react";
import { useTheme } from "next-themes";
import { Choice } from "@/components/ui/Choice";
import { Panel } from "@/components/ui/Panel";
import { Toggle } from "@/components/ui/Toggle";
import { Window } from "@/components/ui/Window";
import { useAccount } from "@/lib/account/store";
import { useChangeLang } from "@/lib/account/use-change-lang";
import { useSend } from "@/lib/account/use-send";
import { ALERTS } from "@/lib/account/profile";
import { currencyNames } from "@/lib/format";
import { LANG_NAMES } from "@/lib/i18n/lang";
import { useText } from "@/lib/i18n/text";
import { Profile } from "./Profile";

export function Settings() {
  const { lang, t } = useText();
  const texts = t.settings;
  const { alerts, twoStep, wallet, currency } = useAccount();
  const send = useSend();
  const changeLang = useChangeLang();
  const { resolvedTheme, setTheme } = useTheme();
  const [isResetting, setResetting] = useState(false);
  const [isBusy, setBusy] = useState(false);
  const [resets, setResets] = useState(0);
  const reset = async () => {
    setBusy(true);
    const isDone = await send("restart", {});
    setBusy(false);
    setResetting(false);
    if (!isDone) return;
    setResets(resets + 1);
    toast.success(texts.restarted);
  };
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {/* The key shows the new profile after a reset or a sign in. */}
      <Profile key={`${resets} ${wallet?.address}`} />
      <Panel title={texts.notifications}>
        {ALERTS.map((kind) => (
          <Toggle
            key={kind}
            {...texts.alerts[kind]}
            value={alerts[kind]}
            onChange={(on) => send("saveSettings", { alert: kind, on })}
          />
        ))}
      </Panel>
      <Panel title={texts.display} className="space-y-4">
        <Choice label={t.common.language} options={LANG_NAMES} value={lang} onChange={changeLang} />
        <Choice
          label={t.common.currency}
          options={currencyNames(t)}
          value={currency}
          onChange={(currency) => send("saveSettings", { currency })}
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
          onChange={(twoStep) => send("saveSettings", { twoStep })}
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
          <Button variant="danger" isPending={isBusy} onPress={reset}>
            {texts.restartConfirm}
          </Button>
        }
      >
        <p>{texts.restartText}</p>
      </Window>
    </div>
  );
}
