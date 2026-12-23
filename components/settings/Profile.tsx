import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Form, toast } from "@heroui/react";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { TextInput } from "@/components/ui/TextInput";
import { useSend } from "@/lib/account/use-send";
import { useAccount } from "@/lib/stores/account";
import { PhotoField } from "./PhotoField";

export function Profile() {
  const { t } = useTranslation();
  const demo = useAccount();
  const send = useSend();
  const [profile, setProfile] = useState(demo.profile);
  const [isBusy, setBusy] = useState(false);
  const set = (field: keyof typeof profile) => (value: string) => setProfile({ ...profile, [field]: value });

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    if (await send("saveProfile", profile)) toast.success(t("settings.saved"));
    setBusy(false);
  };

  return (
    <Panel title={t("settings.profile")}>
      <PhotoField />
      <Form onSubmit={save} className="space-y-4">
        <TextInput label={t("settings.name")} value={profile.name} onChange={set("name")} />
        <TextInput label={t("settings.email")} type="email" value={profile.email} onChange={set("email")} />
        <TextInput
          label={t("settings.phone")}
          type="tel"
          optional
          value={profile.phone}
          onChange={set("phone")}
          placeholder="+229 01 00 00 00 00"
        />
        <TextInput label={t("settings.team")} optional value={profile.team ?? ""} onChange={set("team")} />
        <Button type="submit" isPending={isBusy}>
          {t("settings.save")}
        </Button>
      </Form>
    </Panel>
  );
}
