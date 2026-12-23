"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Form } from "@heroui/react";
import { useDemo } from "@/lib/demo/use-demo";
import { BigField } from "./BigField";
import { Brand } from "./Brand";
import { GoogleLogo } from "./GoogleLogo";
import { Shapes } from "./Shapes";

const TEXTS = {
  signIn: {
    title: "Welcome back to your money",
    submit: "Sign in",
    question: "New to Tokena?",
    link: { href: "/SignUp", name: "Create an account" },
    next: "/Dashboard",
  },
  signUp: {
    title: "One account for your money and your crypto",
    submit: "Create my account",
    question: "Already have an account?",
    link: { href: "/SignIn", name: "Sign in" },
    next: "/Welcome",
  },
};

/** A simulation: every email and password work, and the password is never stored. */
export function AuthForm({ mode }: { mode: keyof typeof TEXTS }) {
  const router = useRouter();
  const [, change] = useDemo();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { title, submit, question, link, next } = TEXTS[mode];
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
      <header className="p-4 md:px-6 md:py-5">
        <Brand />
      </header>
      <main className="mx-auto flex w-full max-w-108 flex-1 flex-col justify-center gap-5 px-4 pb-8">
        <Shapes />
        <h1 className="text-center text-3xl font-semibold tracking-tight text-balance">{title}</h1>
        <Button fullWidth variant="outline" className="h-12 text-base" onPress={() => router.push(next)}>
          <GoogleLogo />
          Continue with Google
        </Button>
        <p className="flex items-center gap-3 text-sm text-muted before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
          or
        </p>
        <Form onSubmit={send} className="space-y-3">
          {isNew && <BigField label="Name" value={name} onChange={setName} autoComplete="name" />}
          <BigField label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
          <BigField
            label="Password"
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
          <Link href={link.href} className="font-semibold text-brand-text hover:underline">
            {link.name}
          </Link>
        </p>
        <p className="text-center text-sm text-muted">
          This is a demo. Use any email and a made-up password: the password is not kept.
        </p>
      </main>
    </>
  );
}
