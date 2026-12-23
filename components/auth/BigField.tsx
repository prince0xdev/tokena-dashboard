"use client";

import { useState } from "react";
import { Button, FieldError, Input, Label, TextField } from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";
import { useText } from "@/lib/i18n/text";

interface Props {
  label: string;
  value: string;
  onChange: (text: string) => void;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  minLength?: number;
}

/** A tall field of the pages before the dashboard. A password can be shown. */
export function BigField({ label, value, onChange, type = "text", autoComplete, minLength }: Props) {
  const [isShown, setShown] = useState(false);
  const texts = useText().t.auth;
  const isPassword = type === "password";
  return (
    <TextField
      fullWidth
      isRequired
      type={isPassword && isShown ? "text" : type}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      minLength={minLength}
    >
      <Label>{label}</Label>
      <div className="relative">
        <Input className={`h-12 w-full px-4 text-base ${isPassword ? "pr-14" : ""}`} />
        {isPassword && (
          <Button
            isIconOnly
            variant="ghost"
            className="absolute top-1 right-1 size-10 text-muted"
            aria-label={isShown ? texts.hidePassword : texts.showPassword}
            onPress={() => setShown(!isShown)}
          >
            {isShown ? <EyeOff /> : <Eye />}
          </Button>
        )}
      </div>
      <FieldError />
    </TextField>
  );
}
