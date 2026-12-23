import { useTranslation } from "react-i18next";
import { Modal } from "@heroui/react";

interface Props {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  footer?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function Window({ title, isOpen, onClose, footer, className = "sm:max-w-md", children }: Props) {
  const { t } = useTranslation();
  return (
    <Modal.Backdrop isOpen={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Modal.Container>
        <Modal.Dialog className={`rounded-xl p-5 ${className}`}>
          <Modal.CloseTrigger aria-label={t("common.close")} />
          <Modal.Header>
            <Modal.Heading className="pr-8 text-xl font-bold">{title}</Modal.Heading>
          </Modal.Header>
          <Modal.Body className="space-y-5 p-1 text-base text-foreground">{children}</Modal.Body>
          {footer && <Modal.Footer>{footer}</Modal.Footer>}
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
