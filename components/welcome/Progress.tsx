import { useTranslation } from "react-i18next";

export function Progress({ step, count }: { step: number; count: number }) {
  const { t } = useTranslation();
  return (
    <div
      role="progressbar"
      aria-label={t("auth.questions")}
      aria-valuemin={1}
      aria-valuemax={count}
      aria-valuenow={step + 1}
      aria-valuetext={t("auth.question", { number: step + 1, count })}
      className="h-2 w-52 overflow-hidden rounded-full bg-default max-md:order-last max-md:w-full"
    >
      <div
        className="h-full rounded-full bg-accent transition-[width] duration-300"
        style={{ width: `${((step + 1) / count) * 100}%` }}
      />
    </div>
  );
}
