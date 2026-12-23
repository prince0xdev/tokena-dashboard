"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Form } from "@heroui/react";
import { Button } from "@/components/ui/Button";
import { LangButton } from "@/components/layout/LangButton";
import { PATHS } from "@/lib/routes";
import { BigField } from "./BigField";
import { Brand } from "./Brand";
import { CodeForm } from "./CodeForm";
import { OtherWays } from "./OtherWays";
import { Shapes } from "./Shapes";
import { useSignIn } from "./useSignIn";

const OTHER = {
  signIn: PATHS.signUp,
  signUp: PATHS.signIn,
};

/** Sign in and sign up. Reown keeps the accounts, so there is no password here. */
export function AuthForm({ mode }: { mode: keyof typeof OTHER }) {
  const account = useSignIn();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { t } = useTranslation();
  const isNew = mode === "signUp";
  const newName = isNew ? name.trim() : undefined;

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    if (isNew && !newName) return;
    account.sendCode(email, newName);
  };
  return (
    <>
      <header className="flex items-center justify-between p-4 md:px-6 md:py-5">
        <Brand />
        <LangButton />
      </header>
      <main className="mx-auto flex w-full max-w-108 flex-1 flex-col justify-center gap-5 px-4 pb-8">
        <Shapes />
        {account.step !== "form" ? (
          <CodeForm email={email} name={newName} account={account} />
        ) : (
          <>
            <h1 className="text-center text-3xl font-semibold tracking-tight text-balance">
              {t(`auth.${mode}.title`)}
            </h1>
            <OtherWays busy={account.busy} onGoogle={account.withGoogle} />
            <Form onSubmit={send} className="space-y-3">
              {isNew && (
                <BigField label={t("auth.name")} value={name} onChange={setName} autoComplete="name" />
              )}
              <BigField
                label={t("auth.email")}
                type="email"
                value={email}
                onChange={setEmail}
                autoComplete="email"
              />
              <Button
                type="submit"
                fullWidth
                isPending={account.busy === "email"}
                isDisabled={account.busy !== null}
                className="mt-2 h-12 text-base"
              >
                {t(`auth.${mode}.submit`)}
              </Button>
              <p className="text-center text-sm text-muted">{t("auth.hint")}</p>
            </Form>
            <p className="text-center">
              <span className="text-muted">{t(`auth.${mode}.question`)} </span>
              <Link href={OTHER[mode]} className="font-semibold text-brand-text hover:underline">
                {t(`auth.${mode}.link`)}
              </Link>
            </p>
            <Link href={PATHS.dashboard} className="text-center text-sm text-muted hover:underline">
              {t("auth.visit")}
            </Link>
          </>
        )}
      </main>
    </>
  );
}
