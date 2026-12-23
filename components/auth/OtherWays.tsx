import { useTranslation } from "react-i18next";
import { Button } from "@heroui/react";
import { Wallet } from "lucide-react";
import { useWallet } from "@/components/wallet/context";
import { GoogleLogo } from "./GoogleLogo";

interface Props {
  isDisabled: boolean;
  onGoogle: () => void;
}

/** Google and wallets, above the email. */
export function OtherWays({ isDisabled, onGoogle }: Props) {
  const { open } = useWallet();
  const { t } = useTranslation();
  return (
    <>
      <div className="space-y-3">
        <Button
          fullWidth
          variant="outline"
          className="h-12 text-base"
          isDisabled={isDisabled}
          onPress={onGoogle}
        >
          <GoogleLogo />
          {t("auth.google")}
        </Button>
        <Button fullWidth variant="outline" className="h-12 text-base" isDisabled={isDisabled} onPress={open}>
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
