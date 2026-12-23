import { useTranslation } from "react-i18next";
import { Wallet } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useWallet } from "@/components/wallet/context";
import { GoogleLogo } from "./GoogleLogo";
import type { Way } from "./useSignIn";

interface Props {
  busy: Way | null;
  onGoogle: () => Promise<void>;
}

/** Google and wallets, above the email. */
export function OtherWays({ busy, onGoogle }: Props) {
  const { open } = useWallet();
  const { t } = useTranslation();
  return (
    <>
      <div className="space-y-3">
        <Button
          fullWidth
          variant="outline"
          className="h-12 text-base"
          isPending={busy === "google"}
          isDisabled={busy !== null}
          onPress={onGoogle}
        >
          <GoogleLogo />
          {t("auth.google")}
        </Button>
        <Button
          fullWidth
          variant="outline"
          className="h-12 text-base"
          isPending={busy === "wallet"}
          isDisabled={busy !== null}
          onPress={open}
        >
          <Wallet aria-hidden="true" />
          {t("auth.wallet")}
        </Button>
      </div>
      <p className="flex items-center gap-3 text-sm text-muted before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        {t("auth.or")}
      </p>
    </>
  );
}
