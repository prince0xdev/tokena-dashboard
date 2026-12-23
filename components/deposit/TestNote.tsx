import { useTranslation } from "react-i18next";

/** Says that no real money moves, and which number to type. */
export function TestNote() {
  const { t } = useTranslation();
  return (
    <div className="space-y-1 rounded-lg bg-brand-soft p-3 text-sm">
      <p className="font-semibold text-brand-text">{t("money.deposit.test")}</p>
      <p>{t("money.deposit.numbers")}</p>
    </div>
  );
}
