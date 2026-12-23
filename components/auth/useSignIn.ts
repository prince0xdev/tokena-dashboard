import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { useWallet } from "@/components/wallet/context";
import { openPopup } from "@/lib/popup";
import { PATHS } from "@/lib/routes";
import type { Next } from "@/lib/sign-in";
import { useAccount } from "@/lib/stores/account";

type Step = "form" | Exclude<Next, "done">;

/** Signs in through Reown, then opens the dashboard, or the questions the first time. */
export function useSignIn() {
  const router = useRouter();
  const { signIn, enter } = useWallet();
  const { wallet, welcomed } = useAccount();
  const { t } = useTranslation();
  const [step, setStep] = useState<Step>("form");
  const [isBusy, setBusy] = useState(false);
  const [isWrong, setWrong] = useState(false);
  const google = useRef<AbortController>(null);

  useEffect(() => {
    signIn().catch(() => {});
    return () => google.current?.abort();
  }, [signIn]);

  const isIn = wallet !== null;
  useEffect(() => {
    if (isIn) router.replace(welcomed ? PATHS.dashboard : PATHS.welcome);
  }, [isIn, welcomed, router]);

  const run = async (work: () => Promise<void>, failed: string = t("auth.errors.failed")) => {
    setBusy(true);
    try {
      await work();
      await enter();
    } catch (error) {
      const seconds = /after (\d+) seconds/.exec(String(error))?.[1];
      toast.danger(seconds ? t("auth.errors.wait", { seconds }) : failed);
    }
    setBusy(false);
  };

  return {
    step,
    isBusy,
    isWrong,
    clear: () => setWrong(false),
    back: () => setStep("form"),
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
      }, t("auth.errors.send")),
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
        if (!popup) return void toast.danger(t("auth.errors.popup"));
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
