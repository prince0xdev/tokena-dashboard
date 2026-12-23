import { Button } from "@heroui/react";
import { Wallet } from "lucide-react";
import { useWallet } from "@/components/wallet/context";
import { useText } from "@/lib/i18n/text";
import { GoogleLogo } from "./GoogleLogo";

interface Props {
  isDisabled: boolean;
  onGoogle: () => void;
  /** The window of Reown takes over from here. */
  onStart: () => void;
}

/** Google and wallets, above the email. */
export function OtherWays({ isDisabled, onGoogle, onStart }: Props) {
  const { open } = useWallet();
  const texts = useText().t.auth;
  const withWallet = () => {
    onStart();
    open();
  };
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
          {texts.google}
        </Button>
        <Button
          fullWidth
          variant="outline"
          className="h-12 text-base"
          isDisabled={isDisabled}
          onPress={withWallet}
        >
          <Wallet aria-hidden="true" />
          {texts.wallet}
        </Button>
      </div>
      <p className="flex items-center gap-3 text-sm text-muted before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        {texts.or}
      </p>
    </>
  );
}
