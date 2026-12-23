"use client";

import { Button as Base, Spinner } from "@heroui/react";
import { useWaiting } from "@/lib/use-waiting";

type Props = Omit<React.ComponentProps<typeof Base>, "children" | "className" | "onPress"> & {
  className?: string;
  children?: React.ReactNode;
  /** When it gives a promise, the button shows a loader until the end. */
  onPress?: () => unknown;
};

/** The button of the whole site. While it waits, a loader takes the place of its icon. */
export function Button({
  onPress,
  className = "",
  isPending,
  isDisabled,
  isIconOnly,
  children,
  ...props
}: Props) {
  const [isWaiting, follow] = useWaiting();
  const isBusy = isPending || isWaiting;
  return (
    <Base
      {...props}
      className={`data-[pending=true]:opacity-100! ${className}`}
      isIconOnly={isIconOnly}
      isPending={isBusy}
      isDisabled={isDisabled && !isBusy}
      onPress={onPress && (() => follow(onPress()))}
    >
      {isBusy && <Spinner size="sm" color="current" />}
      {isBusy ? <Waiting isHidden={isIconOnly}>{children}</Waiting> : children}
    </Base>
  );
}

/** Keeps the text and hides the icon. */
const Waiting = ({ isHidden, children }: { isHidden?: boolean; children: React.ReactNode }) =>
  isHidden ? null : <span className="contents [&>svg]:hidden">{children}</span>;
