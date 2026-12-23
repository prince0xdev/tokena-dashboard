"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { FormWindow } from "@/components/ui/FormWindow";
import { TextInput } from "@/components/ui/TextInput";
import { PROFILE_LATER } from "@/lib/account/session";
import { useSend } from "@/lib/account/use-send";
import type { Profile } from "@/lib/demo/types";
import { useAccount } from "@/lib/stores/account";
import { useKnown } from "@/lib/stores/known";

/** Someone who came with a wallet has its address as a name. */
const realName = ({ name }: Profile) => (name.startsWith("0x") ? "" : name);

/** Asks a new member for what is missing. "Later" is kept until the tab is closed. */
export function CompleteProfile() {
  const { wallet, profile } = useAccount();
  const isKnown = useKnown();
  const isMissing = !realName(profile) || !profile.email || !profile.phone;
  if (!isKnown || !wallet || !isMissing) return null;
  return <ProfileWindow key={wallet.address} profile={profile} />;
}

function ProfileWindow({ profile }: { profile: Profile }) {
  const { t } = useTranslation();
  const send = useSend();
  const [isOpen, setOpen] = useState(() => !sessionStorage.getItem(PROFILE_LATER));
  const [name, setName] = useState(realName(profile));
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);

  const save = async () => {
    const isDone = await send("saveProfile", { name, email, phone, team: profile.team });
    if (isDone) toast.success(t("settings.saved"));
    return isDone;
  };
  return (
    <FormWindow
      title={t("settings.complete.title")}
      submit={t("settings.save")}
      cancel={t("settings.complete.later")}
      isOpen={isOpen}
      onClose={() => {
        sessionStorage.setItem(PROFILE_LATER, "1");
        setOpen(false);
      }}
      onSubmit={save}
      isReady={[name, email, phone].every((value) => value.trim())}
    >
      <p>{t("settings.complete.text")}</p>
      <TextInput label={t("settings.name")} value={name} onChange={setName} />
      <TextInput label={t("settings.email")} type="email" value={email} onChange={setEmail} />
      <TextInput
        label={t("settings.complete.phone")}
        type="tel"
        value={phone}
        onChange={setPhone}
        placeholder="+229 01 00 00 00 00"
      />
    </FormWindow>
  );
}
