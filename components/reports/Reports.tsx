"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Download } from "lucide-react";
import { FlowChart } from "@/components/charts/FlowChart";
import { PriceChart } from "@/components/charts/PriceChart";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import { Stat } from "@/components/ui/Stat";
import { useMoney } from "@/lib/currency";
import { balanceHistory, categories, flow, lastDays, moneyIn, moneyOut } from "@/lib/demo/reports";
import { useDates } from "@/lib/demo/dates";
import { useAccount } from "@/lib/account/store";
import { percent } from "@/lib/format";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { csv, download } from "@/lib/download";
import { Categories } from "./Categories";

const BARS = 6;

export function Reports() {
  const write = useMoney();
  const { lang, t } = useText();
  const texts = t.reports;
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
      fill(texts.file, { days }),
      csv([
        [texts.from, texts.incomeInDollars, texts.spendingInDollars],
        ...periods.map((row) => [row.label, row.in, row.out]),
        [],
        [texts.category, texts.spendingInDollars],
        ...spending.map(({ category, total }) => [t.categories[category], total]),
      ]),
    );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Filter label={texts.period} options={texts.periods} value={period} onChange={setPeriod} />
        <Button variant="outline" onPress={save}>
          <Download />
          {texts.download}
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Stat name={texts.income} value={write(received)} />
        <Stat name={texts.spending} value={write(spent)} />
        <Stat name={texts.kept} value={percent(received ? (1 - spent / received) * 100 : 0, lang)} />
      </div>
      <Panel id="balance" title={texts.balance}>
        <div className="pt-8">
          <PriceChart
            points={balanceHistory(demo, days)}
            write={write}
            label={fill(texts.balanceOver, { period: texts.periods[period] })}
          />
        </div>
      </Panel>
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel id="flow" title={texts.flow}>
          <FlowChart periods={periods} />
        </Panel>
        <Panel id="categories" title={texts.byCategory}>
          {spending.length ? <Categories items={spending} /> : <Empty>{texts.nothing}</Empty>}
        </Panel>
      </div>
    </>
  );
}
