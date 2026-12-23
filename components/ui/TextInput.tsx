import { FieldError, Input, Label, TextArea, TextField } from "@heroui/react";

interface Props {
  label: string;
  value: string;
  onChange: (text: string) => void;
  type?: "text" | "email" | "tel";
  placeholder?: string;
  optional?: boolean;
  long?: boolean;
}

export function TextInput({ label, value, onChange, type = "text", placeholder, optional, long }: Props) {
  return (
    <TextField fullWidth type={type} value={value} onChange={onChange} isRequired={!optional}>
      <Label>{label}</Label>
      {long ? (
        <TextArea placeholder={placeholder} rows={8} className="text-base md:text-sm" />
      ) : (
        <Input placeholder={placeholder} className="h-10 md:h-9 text-base md:text-sm" />
      )}
      <FieldError />
    </TextField>
  );
}
