import { useState } from "react";
import { Button, Form, toast } from "@heroui/react";
import { Panel } from "@/components/ui/Panel";
import { TextInput } from "@/components/ui/TextInput";
import { useAccount } from "@/lib/account/store";
import { useSend } from "@/lib/account/use-send";
import { useText } from "@/lib/i18n/text";

export function Profile() {
  const texts = useText().t.settings;
  const demo = useAccount();
  const send = useSend();
  const [profile, setProfile] = useState(demo.profile);
  const [isBusy, setBusy] = useState(false);
  const set = (field: keyof typeof profile) => (value: string) => setProfile({ ...profile, [field]: value });

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    if (await send("saveProfile", profile)) toast.success(texts.saved);
    setBusy(false);
  };

  return (
    <Panel title={texts.profile}>
      <Form onSubmit={save} className="space-y-4">
        <TextInput label={texts.name} value={profile.name} onChange={set("name")} />
        <TextInput label={texts.email} type="email" value={profile.email} onChange={set("email")} />
        <TextInput
          label={texts.phone}
          type="tel"
          optional
          value={profile.phone}
          onChange={set("phone")}
          placeholder="+229 01 00 00 00 00"
        />
        <TextInput label={texts.team} optional value={profile.team ?? ""} onChange={set("team")} />
        <Button type="submit" isPending={isBusy}>
          {texts.save}
        </Button>
      </Form>
    </Panel>
  );
}
