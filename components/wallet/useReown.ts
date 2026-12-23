import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Refusal } from "@/lib/account/check";
import { closeSession, homeOf, isMember, openSession } from "@/lib/account/session";
import { changeLang, useLang } from "@/lib/i18n/use-lang";
import { getMember } from "@/lib/stores/account";
import { usePreferences } from "@/lib/stores/preferences";

/** Links Reown, which knows who people are, with our API, which keeps their accounts. */
export function useReown() {
  const { t } = useTranslation();
  const lang = useLang();
  const typedName = useRef("");
  const isLeaving = useRef(false);
  const [isEntering, setEntering] = useState(false);
  const entering = useRef<Promise<void> | null>(null);
  const loading = useRef<Promise<(typeof import("@/lib/reown"))["wallet"]> | null>(null);
  const events = useRef({ enter: () => Promise.resolve(), failed: (_: unknown) => {} });

  const load = useCallback(async () => {
    loading.current ??= Promise.all([import("@/lib/reown"), import("@/lib/authentication")]).then(
      ([{ wallet, isDisconnectButton }, { authentication, signals }]) => {
        authentication.on("sessionChanged", (session) => session && events.current.enter());
        wallet.subscribeAccount(({ status }) => status === "connected" && events.current.enter());
        // Reown can lose a connection by itself. Only its Disconnect button ends the session here.
        signals.cleared = () => {
          if (isLeaving.current || !getMember() || !isDisconnectButton()) return;
          closeSession().catch(events.current.failed);
        };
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
    setEntering(true);
    entering.current ??= openSession({
      ...person,
      name: typedName.current || person.name,
      lang,
      ...usePreferences.getState(),
    })
      .then((account) => {
        toast.success(t("money.wallet.signedIn", { name: account.profile.name }));
        if (account.lang !== lang) changeLang(account.lang, homeOf(account));
      })
      .catch((error) => {
        failed(error);
        // Without an account here, staying connected at Reown would mean nothing.
        leave().catch(() => {});
      })
      .finally(() => {
        entering.current = null;
        setEntering(false);
      });
    await entering.current;
  }, [lang, t, failed, leave]);

  useEffect(() => {
    events.current = { enter, failed };
  }, [enter, failed]);

  const setName = useCallback((name: string) => void (typedName.current = name), []);
  return { load, leave, enter, setName, isEntering };
}
