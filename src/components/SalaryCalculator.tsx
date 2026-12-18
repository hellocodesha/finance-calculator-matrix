"use client";

import { useState } from "react";
import { salaryEstimate } from "@/lib/geshui";
import { Estimate, Field, Result, numeric, yuan } from "./EstimateFields";

const example = { salary: "15000", social: "1500", fund: "1000", special: "1500" };

export function SalaryCalculator() {
  const [form, setForm] = useState(example);
  const [reverse, setReverse] = useState(false);
  const social = numeric(form.social);
  const fund = numeric(form.fund);
  const result = salaryEstimate(numeric(form.salary), social, fund, numeric(form.special), reverse);
  function field(key: keyof typeof example, label: string) {
    return <Field label={label} value={form[key]} onChange={s => setForm({ ...form, [key]: s })} />;
  }
  return (
    <Estimate reset={() => { setForm(example); setReverse(false); }} fields={
      <>
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="换算方向">
          {["税前算到手", "到手反推税前"].map((name, i) => (
            <button key={name} type="button" aria-pressed={reverse === Boolean(i)}
              className="rounded-xl border border-line px-1 py-3 text-sm aria-pressed:bg-ink aria-pressed:text-white"
              onClick={() => {
                if (reverse === Boolean(i)) return;
                if (result) setForm({ ...form, salary: (reverse ? result.gross : result.monthlyNet).toFixed(2) });
                setReverse(Boolean(i));
              }}>{name}</button>
          ))}
        </div>
        {field("salary", reverse ? "目标月均到手工资（元）" : "税前月薪（元）")}
        <div className="grid gap-4 sm:grid-cols-2">
          {field("social", "个人社保（元/月）")}
          {field("fund", "个人公积金（元/月）")}
        </div>
        {field("special", "专项附加扣除（元/月）")}
        <p className="text-sm leading-6 text-muted">请按工资单填写个人实缴额。月薪及扣除按全年 12 个月不变估算，不含年终奖。</p>
      </>
    }>
      {result ? (
        <Result label={reverse ? "需要的税前月薪" : "平均每月到手工资"}
          value={yuan(reverse ? result.gross : result.monthlyNet)}
          rows={[
            [reverse ? "月均到手" : "税前月薪", yuan(reverse ? result.monthlyNet : result.gross)],
            ["个人社保和公积金合计 / 月", yuan(social + fund)],
            ["月均个税", yuan(result.tax / 12)],
            ["全年个税", yuan(result.tax)],
            ["全年到手", yuan(result.annualNet)],
          ]}>
          月均值按全年税后收入除以 12 计算。采用累计预扣法时，各月实际到账金额可能不同。
        </Result>
      ) : <p>各项请填 0 至 1000 万元，最多两位小数。个人社保与公积金之和不能超过税前月薪。</p>}
    </Estimate>
  );
}
