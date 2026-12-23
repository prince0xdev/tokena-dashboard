"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Form } from "@heroui/react";
import { useDemo } from "@/lib/demo/use-demo";
import { LangButton } from "@/components/layout/LangButton";
import { useText } from "@/lib/i18n/text";
import { BigField } from "./BigField";
import { Brand } from "./Brand";
import { GoogleLogo } from "./GoogleLogo";
import { Shapes } from "./Shapes";

const PATHS = {
  signIn: { other: "/SignUp", next: "/Dashboard" },
  signUp: { other: "/SignIn", next: "/Welcome" },
};

/** A simulation: every email and password work, and the password is never stored. */
export function AuthForm({ mode }: { mode: keyof typeof PATHS }) {
  const router = useRouter();
  const [, change] = useDemo();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const texts = useText().t.auth;
  const { title, submit, question, link } = texts[mode];
  const { other, next } = PATHS[mode];
  const isNew = mode === "signUp";

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    const profile = { name: name.trim(), email, phone: "" };
    if (isNew && !profile.name) return;
    if (isNew) change((demo) => ({ ...demo, profile }));
    router.push(next);
  };

  return (
    <>
      <header className="flex items-center justify-between p-4 md:px-6 md:py-5">
        <Brand />
        <LangButton />
      </header>
      <main className="mx-auto flex w-full max-w-108 flex-1 flex-col justify-center gap-5 px-4 pb-8">
        <Shapes />
        <h1 className="text-center text-3xl font-semibold tracking-tight text-balance">{title}</h1>
        <Button fullWidth variant="outline" className="h-12 text-base" onPress={() => router.push(next)}>
          <GoogleLogo />
          {texts.google}
        </Button>
        <p className="flex items-center gap-3 text-sm text-muted before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
          {texts.or}
        </p>
        <Form onSubmit={send} className="space-y-3">
          {isNew && <BigField label={texts.name} value={name} onChange={setName} autoComplete="name" />}
          <BigField label={texts.email} type="email" value={email} onChange={setEmail} autoComplete="email" />
          <BigField
            label={texts.password}
            type="password"
            value={password}
            onChange={setPassword}
            autoComplete={isNew ? "new-password" : "current-password"}
            minLength={8}
          />
          <Button type="submit" fullWidth className="mt-2 h-12 text-base">
            {submit}
          </Button>
        </Form>
        <p className="text-center">
          <span className="text-muted">{question} </span>
          <Link href={other} className="font-semibold text-brand-text hover:underline">
            {link}
          </Link>
        </p>
        <p className="text-center text-sm text-muted">{texts.demo}</p>
      </main>
    </>
  );
}
