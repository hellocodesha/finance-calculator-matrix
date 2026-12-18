"use client";

import { useState } from "react";
import { prepay } from "@/lib/mortgage";
import { cents, Estimate, Field, numeric, Result } from "./EstimateFields";

const example = { balance: "800000", months: "240", rate: "3.5", amount: "100000" };

export function PrepaymentCalculator() {
  const [form, setForm] = useState(example);
  const result = prepay(numeric(form.balance), numeric(form.months, 0), numeric(form.rate, 4), numeric(form.amount));
  const { original, reduced, shorter, remaining } = result ?? {};
  function field(key: keyof typeof form, label: string) {
    return <Field label={label} value={form[key]} integer={key === "months"} onChange={s => setForm({ ...form, [key]: s })} />;
  }
  return (
    <Estimate reset={() => setForm(example)} fields={
      <>
        {field("balance", "剩余贷款本金（元）")}
        <div className="grid gap-4 sm:grid-cols-2">
          {field("months", "剩余期数（月）")}
          {field("rate", "年利率（%）")}
        </div>
        {field("amount", "本次提前还款本金（元）")}
        <p className="text-sm leading-6 text-muted">按等额本息估算。假定刚付完本期月供就提前还款，利率保持不变，不计违约金及跨日利息。</p>
      </>
    }>
      {original && reduced && shorter && remaining !== undefined ? (
        <Result label={remaining ? "缩短期限可节省利息" : "全部结清可节省利息"}
          value={cents(original.interest - shorter.interest)}
          rows={[
            ["原月供", cents(original.first)], ["原剩余利息", cents(original.interest)],
            ["提前还款后剩余本金", cents(remaining)],
            ...(remaining > 0 ? [
              ["减月供 · 新月供", cents(reduced.first)],
              ["减月供 · 剩余利息", cents(reduced.interest)],
              ["减月供 · 节省利息", cents(original.interest - reduced.interest)],
              ["缩期限 · 剩余期数", shorter.count + " 个月"],
              ["缩期限 · 剩余利息", cents(shorter.interest)],
            ] as [string,string][] : []),
          ]}>
          {remaining ? "按原月供还款预计可提前 " + (original.count - shorter.count) + " 个月还清，最后一期按实际余额结算。" : "剩余本金已还清，后续无需再付月供。"}
        </Result>
      ) : <p>剩余本金须大于 0 且不超过 10 亿元。提前还款额可填 0 到剩余本金，剩余期数为 1 至 360 的整数，年利率为 0% 至 36%。金额需足以按分摊还。</p>}
    </Estimate>
  );
}
