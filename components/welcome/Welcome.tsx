"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Form, toast } from "@heroui/react";
import { Button } from "@/components/ui/Button";
import { Brand } from "@/components/auth/Brand";
import { LangButton } from "@/components/layout/LangButton";
import { useSend } from "@/lib/account/use-send";
import { PATHS } from "@/lib/routes";
import { useAccount } from "@/lib/stores/account";
import type { Answers } from "./answers";
import { Progress } from "./Progress";
import { STEPS } from "./steps";

const START: Answers = { use: "", team: "", size: "", currency: "USD", design: "cobalt" };

export function Welcome() {
  const router = useRouter();
  const { t } = useTranslation();
  const send = useSend();
  const { wallet } = useAccount();
  const [busy, setBusy] = useState<"skip" | "finish" | null>(null);
  const [answers, setAnswers] = useState(START);
  const [step, setStep] = useState(0);
  const { id, needs, Content } = STEPS[step];
  const isReady = needs.every((need) => answers[need].trim());
  const isLast = step === STEPS.length - 1;

  const finish = async (given: Partial<Answers>) => {
    setBusy(given.use ? "finish" : "skip");
    const isDone = await send("welcome", given);
    // The loader stays until the dashboard is there.
    if (!isDone) return setBusy(null);
    if (given.use) toast.success(t("auth.ready"));
    router.push(PATHS.dashboard);
  };
  const move = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isReady) return;
    if (isLast) return finish(answers);
    setStep(step + 1);
    window.scrollTo(0, 0);
  };

  return (
    <Form onSubmit={move} className="flex flex-1 flex-col">
      <header className="flex flex-wrap items-center justify-between gap-4 p-4 md:px-6 md:py-5">
        <Brand />
        <Progress step={step} count={STEPS.length} />
        <div className="flex gap-2 md:ml-8">
          <LangButton />
          <Button
            variant="ghost"
            isPending={busy === "skip"}
            isDisabled={busy !== null}
            onPress={() => finish({})}
          >
            {t("auth.skip")}
          </Button>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-136 flex-1 flex-col gap-8 px-4 py-8">
        <h1 aria-live="polite" className="text-center text-3xl font-semibold tracking-tight text-balance">
          {t(`auth.steps.${id}`)}
        </h1>
        <Content answers={answers} onChange={(edit) => setAnswers({ ...answers, ...edit })} />
      </main>
      <footer className="sticky bottom-0 z-10 flex justify-between border-t border-border bg-background p-4 md:px-6">
        <Button
          variant="outline"
          className={`h-12 px-6 text-base ${step === 0 && wallet ? "invisible" : ""}`}
          onPress={() => (step ? setStep(step - 1) : router.push(PATHS.signUp))}
        >
          {t("auth.back")}
        </Button>
        <Button
          type="submit"
          isPending={busy === "finish"}
          isDisabled={!isReady || busy !== null}
          className="h-12 px-6 text-base"
        >
          {isLast ? t("auth.finish") : t("auth.next")}
        </Button>
      </footer>
    </Form>
  );
}
