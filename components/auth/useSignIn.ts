import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@heroui/react";
import { useWallet } from "@/components/wallet/context";
import { useDemo } from "@/lib/demo/use-demo";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { openPopup } from "@/lib/popup";
import type { Next } from "@/lib/sign-in";

type Step = "form" | Exclude<Next, "done">;

/** Signs in through Reown, then opens the next page. */
export function useSignIn(next: string) {
  const router = useRouter();
  const { signIn } = useWallet();
  const [{ wallet }] = useDemo();
  const { errors } = useText().t.auth;
  const [step, setStep] = useState<Step>("form");
  const [isBusy, setBusy] = useState(false);
  const [isWrong, setWrong] = useState(false);
  const isStarted = useRef(false);
  const google = useRef<AbortController>(null);

  useEffect(() => {
    signIn().catch(() => {});
    return () => google.current?.abort();
  }, [signIn]);

  const isIn = wallet !== null;
  useEffect(() => {
    if (isIn) router.replace(isStarted.current ? next : "/Dashboard");
  }, [isIn, next, router]);

  const run = async (work: () => Promise<void>, failed: string = errors.failed) => {
    isStarted.current = true;
    setBusy(true);
    try {
      await work();
    } catch (error) {
      const seconds = /after (\d+) seconds/.exec(String(error))?.[1];
      toast.danger(seconds ? fill(errors.wait, { seconds }) : failed);
    }
    setBusy(false);
  };

  return {
    step,
    isBusy,
    isWrong,
    clear: () => setWrong(false),
    back: () => setStep("form"),
    start: () => void (isStarted.current = true),
    sendCode: (email: string, name?: string) =>
      run(async () => {
        const reown = await signIn(name);
        const after = await reown.sendCode(email);
        setWrong(false);
        if (after === "done") return;
        setStep(after);
        if (after === "code") return;
        await reown.waitForDevice();
        setStep("code");
      }, errors.send),
    checkCode: (code: string, name?: string) =>
      run(async () => {
        const reown = await signIn(name);
        try {
          await reown.checkCode(code);
        } catch {
          return setWrong(true);
        }
        await reown.enterWithCode();
      }),
    withGoogle: () =>
      run(async () => {
        const popup = openPopup();
        if (!popup) return void toast.danger(errors.popup);
        google.current?.abort();
        google.current = new AbortController();
        const { signal } = google.current;
        try {
          const reown = await signIn();
          await reown.enterWithGoogle(popup, signal, setBusy);
        } catch (error) {
          popup.close();
          throw error;
        }
      }),
  };
}
