import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Refusal } from "@/lib/account/check";
import { request } from "@/lib/account/request";
import { useDepositStore, type Deposit } from "@/lib/stores/deposit";

type Wanted = { francs: number } | { plan: string; yearly: boolean };

/** Opens the page of FedaPay. The window stays open, with its loader, until that page is there. */
export function useCheckout() {
  const { t } = useTranslation();
  const [isLeaving, setLeaving] = useState(false);
  const pay = async (wanted: Wanted) => {
    try {
      const { url, ...deposit } = await request<Deposit & { url: string }>("POST", "/api/deposits", wanted);
      useDepositStore.setState({ deposit });
      setLeaving(true);
      window.location.assign(url);
      // The browser can bring this page back as it was.
      await new Promise((resolve) => window.addEventListener("pageshow", resolve, { once: true }));
      setLeaving(false);
    } catch (error) {
      toast.danger(t(`errors.${error instanceof Refusal ? error.code : "notSaved"}`));
    }
    return false;
  };
  return { pay, isLeaving };
}
