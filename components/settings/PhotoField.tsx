import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Refusal } from "@/lib/account/check";
import { removePhoto, savePhoto } from "@/lib/account/photo";
import { PATHS } from "@/lib/routes";
import { useAccount } from "@/lib/stores/account";

/** The photo is kept for members only. A visitor is invited to sign in. */
export function PhotoField() {
  const { t } = useTranslation();
  const router = useRouter();
  const { profile, wallet } = useAccount();
  const input = useRef<HTMLInputElement>(null);
  const [isBusy, setBusy] = useState(false);

  const run = async (work: Promise<void>, done: string) => {
    setBusy(true);
    try {
      await work;
      toast.success(done);
    } catch (error) {
      toast.danger(t(`errors.${error instanceof Refusal ? error.code : "notSaved"}`));
    }
    setBusy(false);
  };

  return (
    <div className="mb-4 flex flex-wrap items-center gap-4">
      <Photo profile={profile} className="size-16" />
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          isPending={isBusy}
          onPress={() => (wallet ? input.current?.click() : router.push(PATHS.signIn))}
        >
          {wallet ? t("settings.photo.choose") : t("settings.photo.signIn")}
        </Button>
        {wallet && profile.photo && (
          <Button
            variant="outline"
            isDisabled={isBusy}
            onPress={() => run(removePhoto(), t("settings.photo.removed"))}
          >
            {t("settings.photo.remove")}
          </Button>
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        aria-label={t("settings.photo.choose")}
        onChange={({ target }) => {
          const file = target.files?.[0];
          target.value = "";
          if (file) run(savePhoto(file), t("settings.photo.saved"));
        }}
      />
    </div>
  );
}
