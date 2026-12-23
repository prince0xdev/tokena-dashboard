import { useId } from "react";
import { Button, Form } from "@heroui/react";
import { Window } from "./Window";
import { useText } from "@/lib/i18n/text";

interface Props {
  title: string;
  submit: string;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  isReady: boolean;
  /** Keeps the window open after the form is sent. */
  staysOpen?: boolean;
  children: React.ReactNode;
}

/** A window with a form. It closes by itself once the form is sent, unless `staysOpen`. */
export function FormWindow(props: Props) {
  const { title, submit, isOpen, onClose, onSubmit, isReady, staysOpen, children } = props;
  const id = useId();
  const { cancel } = useText().t.common;
  const footer = (
    <>
      <Button variant="outline" onPress={onClose}>
        {cancel}
      </Button>
      <Button type="submit" form={id} isDisabled={!isReady}>
        {submit}
      </Button>
    </>
  );
  return (
    <Window title={title} isOpen={isOpen} onClose={onClose} footer={footer}>
      <Form
        id={id}
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!isReady) return;
          onSubmit();
          if (!staysOpen) onClose();
        }}
      >
        {children}
      </Form>
    </Window>
  );
}
