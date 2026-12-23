"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Form, InputOTP, REGEXP_ONLY_DIGITS } from "@heroui/react";
import { Button } from "@/components/ui/Button";
import type { useSignIn } from "./useSignIn";

interface Props {
  email: string;
  name?: string;
  account: ReturnType<typeof useSignIn>;
}

/** The second step of an email sign in: the code, or the link to open first on a new device. */
export function CodeForm({ email, name, account }: Props) {
  const [code, setCode] = useState("");
  const { t } = useTranslation();
  const { step, busy, isWrong } = account;
  const isBusy = busy !== null;
  const isCode = step === "code";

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
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          {t(isCode ? "auth.code.title" : "auth.device.title")}
        </h1>
        <p className="text-balance break-words text-muted">
          {t(isCode ? "auth.code.text" : "auth.device.text", { email })}
        </p>
      </div>
      {isCode && (
        <Form onSubmit={send} className="space-y-5">
          <InputOTP
            autoFocus
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            aria-label={t("auth.code.label")}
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
              {t("auth.code.wrong")}
            </p>
          )}
          <Button
            type="submit"
            fullWidth
            isPending={isBusy}
            isDisabled={code.length < 6}
            className="h-12 text-base"
          >
            {t("auth.code.submit")}
          </Button>
        </Form>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        {isCode && (
          <Button variant="ghost" isDisabled={isBusy} onPress={again}>
            {t("auth.code.again")}
          </Button>
        )}
        <Button variant="ghost" onPress={account.back}>
          {t("auth.code.other")}
        </Button>
      </div>
    </>
  );
}
