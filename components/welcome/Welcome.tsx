"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Form, toast } from "@heroui/react";
import { Brand } from "@/components/auth/Brand";
import { useCurrency } from "@/lib/currency";
import { updateCard } from "@/lib/demo/actions";
import { useDemo } from "@/lib/demo/use-demo";
import type { Answers } from "./answers";
import { Progress } from "./Progress";
import { STEPS } from "./steps";

const START: Answers = { use: "", team: "", size: "", currency: "USD", design: "cobalt" };

export function Welcome() {
  const router = useRouter();
  const [, change] = useDemo();
  const [, setCurrency] = useCurrency();
  const [answers, setAnswers] = useState(START);
  const [step, setStep] = useState(0);
  const { title, needs, Content } = STEPS[step];
  const isReady = needs.every((need) => answers[need].trim());
  const isLast = step === STEPS.length - 1;

  const finish = () => {
    setCurrency(answers.currency);
    change((demo) => ({
      ...updateCard(demo, demo.cards[0].id, { design: answers.design }),
      profile: { ...demo.profile, team: answers.team.trim() },
    }));
    toast.success("Your account is ready");
    router.push("/Dashboard");
  };
  const move = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isReady) return;
    if (isLast) return finish();
    setStep(step + 1);
    window.scrollTo(0, 0);
  };

  return (
    <Form onSubmit={move} className="flex flex-1 flex-col">
      <header className="flex flex-wrap items-center justify-between gap-4 p-4 md:px-6 md:py-5">
        <Brand />
        <Progress step={step} count={STEPS.length} />
        <Button variant="ghost" className="md:ml-20" onPress={() => router.push("/Dashboard")}>
          Skip
        </Button>
      </header>
      <main className="mx-auto flex w-full max-w-136 flex-1 flex-col gap-8 px-4 py-8">
        <h1 aria-live="polite" className="text-center text-3xl font-semibold tracking-tight text-balance">
          {title}
        </h1>
        <Content answers={answers} onChange={(edit) => setAnswers({ ...answers, ...edit })} />
      </main>
      <footer className="sticky bottom-0 z-10 flex justify-between border-t border-border bg-background p-4 md:px-6">
        <Button
          variant="outline"
          className="h-12 px-6 text-base"
          onPress={() => (step ? setStep(step - 1) : router.push("/SignUp"))}
        >
          Back
        </Button>
        <Button type="submit" isDisabled={!isReady} className="h-12 px-6 text-base">
          {isLast ? "Open my dashboard" : "Continue"}
        </Button>
      </footer>
    </Form>
  );
}
