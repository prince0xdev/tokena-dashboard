import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Form } from "@heroui/react";
import { Button } from "@/components/ui/Button";
import { Window } from "./Window";

interface Props {
  title: string;
  submit: string;
  cancel?: string;
  isOpen: boolean;
  onClose: () => void;
  /** The window stays open when this gives false. */
  onSubmit: () => Promise<boolean>;
  isReady: boolean;
  children: React.ReactNode;
}

/** A window with a form. It closes by itself once the form is saved. */
export function FormWindow(props: Props) {
  const { title, submit, cancel, isOpen, onClose, onSubmit, isReady, children } = props;
  const id = useId();
  const [isBusy, setBusy] = useState(false);
  const { t } = useTranslation();
  const footer = (
    <>
      <Button variant="outline" onPress={onClose}>
        {cancel ?? t("common.cancel")}
      </Button>
      <Button type="submit" form={id} isDisabled={!isReady} isPending={isBusy}>
        {submit}
      </Button>
    </>
  );
  return (
    <Window title={title} isOpen={isOpen} onClose={onClose} footer={footer}>
      <Form
        id={id}
        className="space-y-5"
        onSubmit={async (event) => {
          event.preventDefault();
          if (!isReady || isBusy) return;
          setBusy(true);
          const isDone = await onSubmit();
          setBusy(false);
          if (isDone) onClose();
        }}
      >
        {children}
      </Form>
    </Window>
  );
}
