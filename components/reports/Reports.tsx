"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FlowChart } from "@/components/charts/FlowChart";
import { PriceChart } from "@/components/charts/PriceChart";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import { Stat } from "@/components/ui/Stat";
import { useMoney } from "@/lib/currency";
import { useDates } from "@/lib/demo/dates";
import { balanceHistory, categories, flow, lastDays, moneyIn, moneyOut } from "@/lib/demo/reports";
import { csv, download } from "@/lib/download";
import { percent } from "@/lib/format";
import { useLang } from "@/lib/i18n/use-lang";
import { useAccount } from "@/lib/stores/account";
import { Categories } from "./Categories";

const BARS = 6;

export function Reports() {
  const write = useMoney();
  const { t } = useTranslation();
  const lang = useLang();
  const { shortDate } = useDates();
  const demo = useAccount();
  const [period, setPeriod] = useState<"30" | "90" | "180">("90");
  const days = Number(period);
  const list = lastDays(demo.transactions, days);
  const [received, spent] = [moneyIn(list), moneyOut(list)];
  const periods = flow(list, days, BARS).map((row) => ({ ...row, label: shortDate(row.from) }));
  const spending = categories(list);

  const save = () =>
    download(
      t("reports.file", { days }),
      csv([
        [t("reports.from"), t("reports.incomeInDollars"), t("reports.spendingInDollars")],
        ...periods.map((row) => [row.label, row.in, row.out]),
        [],
        [t("reports.category"), t("reports.spendingInDollars")],
        ...spending.map(({ category, total }) => [t(`categories.${category}`), total]),
      ]),
    );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Filter
          label={t("reports.period")}
          options={t("reports.periods", { returnObjects: true })}
          value={period}
          onChange={setPeriod}
        />
        <Button variant="outline" onPress={save}>
          <Download />
          {t("reports.download")}
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Stat name={t("reports.income")} value={write(received)} />
        <Stat name={t("reports.spending")} value={write(spent)} />
        <Stat name={t("reports.kept")} value={percent(received ? (1 - spent / received) * 100 : 0, lang)} />
      </div>
      <Panel id="balance" title={t("reports.balance")}>
        <div className="pt-8">
          <PriceChart
            points={balanceHistory(demo, days)}
            write={write}
            label={t("reports.balanceOver", { period: t(`reports.periods.${period}`) })}
          />
        </div>
      </Panel>
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel id="flow" title={t("reports.flow")}>
          <FlowChart periods={periods} />
        </Panel>
        <Panel id="categories" title={t("reports.byCategory")}>
          {spending.length ? <Categories items={spending} /> : <Empty>{t("reports.nothing")}</Empty>}
        </Panel>
      </div>
    </>
  );
}
