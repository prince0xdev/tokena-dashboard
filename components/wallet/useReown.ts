import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Refusal } from "@/lib/account/check";
import { closeSession, isMember, openSession } from "@/lib/account/session";
import { useLang } from "@/lib/i18n/use-lang";
import { changeLang } from "@/lib/i18n/use-lang";
import { getMember } from "@/lib/stores/account";
import { usePreferences } from "@/lib/stores/preferences";

/** Links Reown, which knows who people are, with our API, which keeps their accounts. */
export function useReown() {
  const { t } = useTranslation();
  const lang = useLang();
  const typedName = useRef("");
  const isLeaving = useRef(false);
  const wasIn = useRef(false);
  const entering = useRef<Promise<void> | null>(null);
  const loading = useRef<Promise<(typeof import("@/lib/reown"))["wallet"]> | null>(null);
  const events = useRef({ enter: () => Promise.resolve(), failed: (_: unknown) => {} });

  const load = useCallback(async () => {
    loading.current ??= Promise.all([import("@/lib/reown"), import("@/lib/authentication")]).then(
      ([{ wallet }, { authentication }]) => {
        authentication.on("sessionChanged", (session) => session && events.current.enter());
        wallet.subscribeAccount(({ status }) => {
          if (status === "connected") {
            wasIn.current = true;
            events.current.enter();
          } else if (status === "disconnected" && wasIn.current) {
            wasIn.current = false;
            if (getMember() && !isLeaving.current) closeSession().catch(events.current.failed);
          }
        });
        return wallet;
      },
    );
    try {
      const modal = await loading.current;
      // Opened too early, the window never loads its email and Google screens.
      await modal.ready();
      return modal;
    } catch (error) {
      loading.current = null;
      throw error;
    }
  }, []);

  const leave = useCallback(async () => {
    isLeaving.current = true;
    try {
      const modal = await load();
      const { leave } = await import("@/lib/leave");
      await leave(() => modal.disconnect());
    } finally {
      isLeaving.current = false;
    }
  }, [load]);

  const failed = useCallback(
    (error: unknown) => void toast.danger(t(`errors.${error instanceof Refusal ? error.code : "notSaved"}`)),
    [t],
  );

  const enter = useCallback(async () => {
    const { identity } = await import("@/lib/sign-in");
    const person = identity();
    if (!person || isLeaving.current || isMember(person.address)) return;
    entering.current ??= openSession({
      ...person,
      name: typedName.current || person.name,
      lang,
      ...usePreferences.getState(),
    })
      .then((account) => {
        toast.success(t("money.wallet.signedIn", { name: account.profile.name }));
        if (account.lang !== lang) changeLang(account.lang);
      })
      .catch((error) => {
        failed(error);
        // Without an account here, staying connected at Reown would mean nothing.
        leave().catch(() => {});
      })
      .finally(() => (entering.current = null));
    await entering.current;
  }, [lang, t, failed, leave]);

  useEffect(() => {
    events.current = { enter, failed };
  }, [enter, failed]);

  const setName = useCallback((name: string) => void (typedName.current = name), []);
  return { load, leave, enter, setName };
}
