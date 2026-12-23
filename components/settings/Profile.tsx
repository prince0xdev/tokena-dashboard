import { useState } from "react";
import { Button, Form, toast } from "@heroui/react";
import { Panel } from "@/components/ui/Panel";
import { TextInput } from "@/components/ui/TextInput";
import { useDemo } from "@/lib/demo/use-demo";

export function Profile() {
  const [demo, change] = useDemo();
  const [profile, setProfile] = useState(demo.profile);
  const set = (field: keyof typeof profile) => (value: string) => setProfile({ ...profile, [field]: value });

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const name = profile.name.trim();
    if (!name) return;
    change((account) => ({ ...account, profile: { ...profile, name } }));
    toast.success("Your profile is saved");
  };

  return (
    <Panel title="Profile">
      <Form onSubmit={save} className="space-y-4">
        <TextInput label="Name" value={profile.name} onChange={set("name")} />
        <TextInput label="Email" type="email" value={profile.email} onChange={set("email")} />
        <TextInput
          label="Phone (optional)"
          type="tel"
          optional
          value={profile.phone}
          onChange={set("phone")}
          placeholder="+229 01 00 00 00 00"
        />
        <TextInput label="Team (optional)" optional value={profile.team ?? ""} onChange={set("team")} />
        <Button type="submit">Save</Button>
      </Form>
    </Panel>
  );
}
