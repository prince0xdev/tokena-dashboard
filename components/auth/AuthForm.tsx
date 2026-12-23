"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Form } from "@heroui/react";
import { LangButton } from "@/components/layout/LangButton";
import { useText } from "@/lib/i18n/text";
import { BigField } from "./BigField";
import { Brand } from "./Brand";
import { CodeForm } from "./CodeForm";
import { OtherWays } from "./OtherWays";
import { Shapes } from "./Shapes";
import { useSignIn } from "./useSignIn";

const PATHS = {
  signIn: { other: "/SignUp", next: "/Dashboard" },
  signUp: { other: "/SignIn", next: "/Welcome" },
};

/** Sign in and sign up. Reown keeps the accounts, so there is no password here. */
export function AuthForm({ mode }: { mode: keyof typeof PATHS }) {
  const { other, next } = PATHS[mode];
  const account = useSignIn(next);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const texts = useText().t.auth;
  const { title, submit, question, link } = texts[mode];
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
            <h1 className="text-center text-3xl font-semibold tracking-tight text-balance">{title}</h1>
            <OtherWays isDisabled={account.isBusy} onGoogle={account.withGoogle} onStart={account.start} />
            <Form onSubmit={send} className="space-y-3">
              {isNew && <BigField label={texts.name} value={name} onChange={setName} autoComplete="name" />}
              <BigField
                label={texts.email}
                type="email"
                value={email}
                onChange={setEmail}
                autoComplete="email"
              />
              <Button type="submit" fullWidth isPending={account.isBusy} className="mt-2 h-12 text-base">
                {submit}
              </Button>
              <p className="text-center text-sm text-muted">{texts.hint}</p>
            </Form>
            <p className="text-center">
              <span className="text-muted">{question} </span>
              <Link href={other} className="font-semibold text-brand-text hover:underline">
                {link}
              </Link>
            </p>
            <Link href="/Dashboard" className="text-center text-sm text-muted hover:underline">
              {texts.visit}
            </Link>
          </>
        )}
      </main>
    </>
  );
}
