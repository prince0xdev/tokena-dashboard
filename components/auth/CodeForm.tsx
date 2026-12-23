"use client";

import { useState } from "react";
import { Button, Form, InputOTP, REGEXP_ONLY_DIGITS } from "@heroui/react";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import type { useSignIn } from "./useSignIn";

interface Props {
  email: string;
  name?: string;
  account: ReturnType<typeof useSignIn>;
}

/** The second step of an email sign in: the code, or the link to open first on a new device. */
export function CodeForm({ email, name, account }: Props) {
  const [code, setCode] = useState("");
  const texts = useText().t.auth;
  const { step, isBusy, isWrong } = account;
  const isCode = step === "code";
  const { title, text } = isCode ? texts.code : texts.device;

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    if (code.length === 6 && !isBusy) account.checkCode(code, name);
  };
  const again = () => {
    setCode("");
    account.sendCode(email, name);
  };

  return (
    <>
      <div aria-live="polite" className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">{title}</h1>
        <p className="text-balance break-words text-muted">{fill(text, { email })}</p>
      </div>
      {isCode && (
        <Form onSubmit={send} className="space-y-5">
          <InputOTP
            autoFocus
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            aria-label={texts.code.label}
            value={code}
            isInvalid={isWrong}
            onChange={(value) => {
              setCode(value);
              account.clear();
            }}
          >
            <InputOTP.Group className="w-full justify-center">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <InputOTP.Slot key={index} index={index} className="h-12 flex-1 text-lg" />
              ))}
            </InputOTP.Group>
          </InputOTP>
          {isWrong && (
            <p role="alert" className="text-center text-sm text-danger">
              {texts.code.wrong}
            </p>
          )}
          <Button
            type="submit"
            fullWidth
            isPending={isBusy}
            isDisabled={code.length < 6}
            className="h-12 text-base"
          >
            {texts.code.submit}
          </Button>
        </Form>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        {isCode && (
          <Button variant="ghost" isDisabled={isBusy} onPress={again}>
            {texts.code.again}
          </Button>
        )}
        <Button variant="ghost" onPress={account.back}>
          {texts.code.other}
        </Button>
      </div>
    </>
  );
}
