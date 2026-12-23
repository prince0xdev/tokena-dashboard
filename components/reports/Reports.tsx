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
import { useDemo } from "@/lib/demo/use-demo";
import { csv, download } from "@/lib/download";
import { Categories } from "./Categories";

const PERIODS = { "30": "30 days", "90": "3 months", "180": "6 months" };
const BARS = 6;

export function Reports() {
  const write = useMoney();
  const [demo] = useDemo();
  const [period, setPeriod] = useState<keyof typeof PERIODS>("90");
  const days = Number(period);
  const list = lastDays(demo.transactions, days);
  const [received, spent] = [moneyIn(list), moneyOut(list)];
  const periods = flow(list, days, BARS);
  const spending = categories(list);

  const save = () =>
    download(
      `tokena-report-${days}-days.csv`,
      csv([
        ["From", "Income in USD", "Spending in USD"],
        ...periods.map((row) => [row.label, row.in, row.out]),
        [],
        ["Category", "Spending in USD"],
        ...spending.map(({ name, total }) => [name, total]),
      ]),
    );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Filter label="Period" options={PERIODS} value={period} onChange={setPeriod} />
        <Button variant="outline" onPress={save}>
          <Download />
          Download report
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Stat name="Income" value={write(received)} />
        <Stat name="Spending" value={write(spent)} />
        <Stat
          name="Share of income kept"
          value={received ? `${((1 - spent / received) * 100).toFixed(0)}%` : "0%"}
        />
      </div>
      <Panel id="balance" title="Balance">
        <div className="pt-8">
          <PriceChart
            points={balanceHistory(demo, days)}
            write={write}
            label={`Balance over ${PERIODS[period]}`}
          />
        </div>
      </Panel>
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Panel id="flow" title="Income and spending">
          <FlowChart periods={periods} />
        </Panel>
        <Panel id="categories" title="Spending by category">
          {spending.length ? <Categories items={spending} /> : <Empty>Nothing was spent.</Empty>}
        </Panel>
      </div>
    </>
  );
}
