import { FieldError, Input, Label, TextField } from "@heroui/react";

interface Props {
  label: string;
  value: string;
  onChange: (text: string) => void;
  type?: "text" | "email";
  autoComplete?: string;
}

/** A tall field of the pages before the dashboard. */
export function BigField({ label, ...props }: Props) {
  return (
    <TextField fullWidth isRequired {...props}>
      <Label>{label}</Label>
      <Input className="h-12 w-full px-4 text-base" />
      <FieldError />
    </TextField>
  );
}
