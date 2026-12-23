"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Button } from "@/components/ui/Button";
import { Choice } from "@/components/ui/Choice";
import { Panel } from "@/components/ui/Panel";
import { Toggle } from "@/components/ui/Toggle";
import { Window } from "@/components/ui/Window";
import { ALERTS } from "@/lib/account/profile";
import { useChangeLang } from "@/lib/account/use-change-lang";
import { useSend } from "@/lib/account/use-send";
import { currencyNames } from "@/lib/format";
import { LANG_NAMES } from "@/lib/i18n/lang";
import { useLang } from "@/lib/i18n/use-lang";
import { useAccount } from "@/lib/stores/account";
import { useCurrency } from "@/lib/stores/preferences";
import { Profile } from "./Profile";

export function Settings() {
  const { t } = useTranslation();
  const lang = useLang();
  const { alerts, twoStep, wallet } = useAccount();
  const currency = useCurrency();
  const send = useSend();
  const changeLang = useChangeLang();
  const { resolvedTheme, setTheme } = useTheme();
  const [isResetting, setResetting] = useState(false);
  const [isBusy, setBusy] = useState(false);
  const [resets, setResets] = useState(0);
  const text = (name: "restart" | "restartTitle" | "restartText" | "restartConfirm" | "restarted") =>
    wallet ? t(`settings.zero.${name}`) : t(`settings.${name}`);
  const reset = async () => {
    setBusy(true);
    const isDone = await send("restart", {});
    setBusy(false);
    setResetting(false);
    if (!isDone) return;
    setResets(resets + 1);
    toast.success(text("restarted"));
  };
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {/* The key shows the new profile after a reset or a sign in. */}
      <Profile key={`${resets} ${wallet?.address}`} />
      <Panel title={t("settings.notifications")}>
        {ALERTS.map((kind) => (
          <Toggle
            key={kind}
            {...t(`settings.alerts.${kind}`, { returnObjects: true })}
            value={alerts[kind]}
            onChange={(on) => send("saveSettings", { alert: kind, on })}
          />
        ))}
      </Panel>
      <Panel title={t("settings.display")} className="space-y-4">
        <Choice label={t("common.language")} options={LANG_NAMES} value={lang} onChange={changeLang} />
        <Choice
          label={t("common.currency")}
          options={currencyNames(t)}
          value={currency}
          onChange={(currency) => send("saveSettings", { currency })}
        />
        <Choice
          label={t("settings.theme")}
          options={t("settings.themes", { returnObjects: true })}
          value={resolvedTheme === "dark" ? "dark" : "light"}
          onChange={setTheme}
        />
      </Panel>
      <Panel title={t("settings.security")}>
        <Toggle
          name={t("settings.code")}
          text={t("settings.codeText")}
          value={twoStep}
          onChange={(twoStep) => send("saveSettings", { twoStep })}
        />
        <Button variant="danger-soft" className="mt-3" onPress={() => setResetting(true)}>
          {text("restart")}
        </Button>
      </Panel>
      <Window
        title={text("restartTitle")}
        isOpen={isResetting}
        onClose={() => setResetting(false)}
        footer={
          <Button variant="danger" isPending={isBusy} onPress={reset}>
            {text("restartConfirm")}
          </Button>
        }
      >
        <p>{text("restartText")}</p>
      </Window>
    </div>
  );
}
