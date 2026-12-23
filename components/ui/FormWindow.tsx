import { useId } from "react";
import { Button, Form } from "@heroui/react";
import { Window } from "./Window";

interface Props {
  title: string;
  submit: string;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  isReady: boolean;
  children: React.ReactNode;
}

/** A window with a form. It closes by itself once the form is sent. */
export function FormWindow({ title, submit, isOpen, onClose, onSubmit, isReady, children }: Props) {
  const id = useId();
  const footer = (
    <>
      <Button variant="tertiary" onPress={onClose}>
        Cancel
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
          onClose();
        }}
      >
        {children}
      </Form>
    </Window>
  );
}
