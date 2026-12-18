"use client";

import { useState } from "react";
import { calculateMortgage, type RepaymentMethod } from "@/lib/mortgage";
import { cents, control, Estimate, Field, numeric, Result } from "./EstimateFields";

type Plan = { rate: string; years: string; method: RepaymentMethod };
const examples: Plan[] = [
  { rate: "3.5", years: "20", method: "equal-payment" },
  { rate: "3", years: "30", method: "equal-payment" },
];

export function LoanComparison() {
  const [amount, setAmount] = useState("1000000");
  const [plans, setPlans] = useState(examples);
  const principalYuan = numeric(amount);
  const [a, b] = plans.map(p => calculateMortgage({
    principalYuan, annualRatePercent: numeric(p.rate, 4), years: numeric(p.years, 0), method: p.method,
  }));
  function update(i: number, patch: Partial<Plan>) {
    setPlans(plans.map((p, j) => j === i ? { ...p, ...patch } : p));
  }
  const gap = a && b ? a.totalInterestCents - b.totalInterestCents : 0;
  return (
    <Estimate reset={() => { setAmount("1000000"); setPlans(examples); }} fields={
      <>
        <Field label="两笔贷款的本金（元）" value={amount} onChange={setAmount} />
        <div className="grid grid-cols-2 gap-3">
          {plans.map((p, i) => (
            <fieldset key={i} className="min-w-0 space-y-3">
              <legend className="mb-2 font-semibold text-cinnabar">方案 {i === 0 ? "A" : "B"}</legend>
              <Field label="年利率（%）" value={p.rate} onChange={rate => update(i, { rate })} />
              <Field label="期限（年）" integer value={p.years} onChange={years => update(i, { years })} />
              <label className="block text-sm">还款方式
                <select className={control} value={p.method} onChange={e => update(i, { method: e.target.value as RepaymentMethod })}>
                  <option value="equal-payment">等额本息</option>
                  <option value="equal-principal">等额本金</option>
                </select>
              </label>
            </fieldset>
          ))}
        </div>
      </>
    }>
      {a && b && principalYuan <= 1e9 ? (
        <Result label={gap === 0 ? "两套方案总利息相同" : (gap < 0 ? "方案 A" : "方案 B") + " 少付的利息"}
          value={cents(Math.abs(gap))}
          rows={[
            ["A · 首月 / 末月", cents(a.firstPaymentCents) + " / " + cents(a.lastPaymentCents)],
            ["B · 首月 / 末月", cents(b.firstPaymentCents) + " / " + cents(b.lastPaymentCents)],
            ["A · 总利息", cents(a.totalInterestCents)], ["B · 总利息", cents(b.totalInterestCents)],
            ["A · 本息合计", cents(a.totalPaymentCents)], ["B · 本息合计", cents(b.totalPaymentCents)],
          ]}>
          首月还款相差 {cents(Math.abs(a.firstPaymentCents - b.firstPaymentCents))}。两笔贷款均按固定利率逐月还款，未计入手续费和担保费。
        </Result>
      ) : <p>请检查贷款金额（大于 0 且不超过 10 亿元）、期限（1 至 30 整年）和年利率（0% 至 36%）。本金需足以按分摊还。</p>}
    </Estimate>
  );
}
