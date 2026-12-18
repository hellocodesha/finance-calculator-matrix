"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  annualBrackets,
  annualNetYuan,
  calculateGeshui,
  monthlyBrackets,
  type GeshuiResult,
  type TaxBracket,
} from "@/lib/geshui";

type Ready = {
  ok: true;
  result: GeshuiResult;
};

type Calculation = Ready | { ok: false; message: string };

function formatYuan(yuan: number): string {
  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(yuan);
}

function formatPercent(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

function parseDecimal(text: string): number | null {
  const normalized = text.replace(/,/g, "").trim();
  if (!normalized) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

function chosenTax(result: GeshuiResult): number {
  return result.recommended === "combined"
    ? result.combinedTax.taxYuan
    : result.separateTaxYuan;
}

export function GeshuiCalculator() {
  const [salaryText, setSalaryText] = useState("20000");
  const [insuranceText, setInsuranceText] = useState("3000");
  const [specialText, setSpecialText] = useState("2000");
  const [bonusText, setBonusText] = useState("0");

  const parsed = useMemo((): Calculation => {
    const salary = parseDecimal(salaryText);
    const insurance = parseDecimal(insuranceText);
    const special = parseDecimal(specialText);
    const bonus = parseDecimal(bonusText);

    if (salary === null || salary < 0 || salary > 10_000_000) {
      return { ok: false, message: "月收入请填 0 到 1000 万之间的数字。" };
    }
    if (insurance === null || insurance < 0) {
      return { ok: false, message: "五险一金请填大于或等于 0 的数字。" };
    }
    if (insurance > salary) {
      return { ok: false, message: "个人缴纳的五险一金不能超过当月税前收入。" };
    }
    if (special === null || special < 0 || special > 1_000_000) {
      return { ok: false, message: "专项附加扣除请填 0 到 100 万之间的数字。" };
    }
    if (bonus === null || bonus < 0 || bonus > 100_000_000) {
      return { ok: false, message: "年终奖请填 0 到 1 亿之间的数字，没有就填 0。" };
    }

    return {
      ok: true,
      result: calculateGeshui({
        monthlySalaryYuan: salary,
        monthlyInsuranceYuan: insurance,
        monthlySpecialYuan: special,
        annualBonusYuan: bonus,
      }),
    };
  }, [salaryText, insuranceText, specialText, bonusText]);

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.9fr)] lg:items-start">
      <form
        className="rounded-2xl border border-line bg-card p-4 sm:p-5"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid gap-4">
          <Field
            id="monthly-salary"
            label="月收入"
            hint="单位：元/月，填税前工资。默认 2 万元，只作示例。"
            value={salaryText}
            onChange={setSalaryText}
          />
          <Field
            id="monthly-insurance"
            label="五险一金"
            hint="单位：元/月。只填个人缴纳部分，不含单位缴纳。"
            value={insuranceText}
            onChange={setInsuranceText}
          />
          <Field
            id="monthly-special"
            label="专项附加扣除"
            hint="单位：元/月。子女教育、继续教育、房贷或房租、赡养老人、婴幼儿照护，按每月可扣金额填写。"
            value={specialText}
            onChange={setSpecialText}
          />
          <div>
            <Field
              id="annual-bonus"
              label="年终奖"
              hint="单位：元。没有就填 0。同一笔奖金只能选择一种计税方式。"
              value={bonusText}
              onChange={setBonusText}
            />
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                ["0", "不发"],
                ["24000", "2.4 万"],
                ["36000", "3.6 万"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setBonusText(value)}
                  className={`h-9 rounded-full border text-sm ${
                    bonusText === value
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </form>

      <section aria-live="polite" className="rounded-2xl bg-ink px-5 py-5 text-paper">
        {parsed.ok ? <ResultPanel result={parsed.result} /> : (
          <div>
            <h2 className="text-lg font-semibold">还不能计算</h2>
            <p className="mt-2 text-sm leading-6 text-paper/75">{parsed.message}</p>
          </div>
        )}
      </section>

      {parsed.ok ? <Details result={parsed.result} /> : null}
    </div>
  );
}

function Field({
  id,
  label,
  hint,
  value,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-medium text-ink">{label}</span>
      <input
        id={id}
        inputMode="decimal"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 h-12 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none focus:border-cinnabar"
      />
      <span className="mt-1 block text-xs leading-5 text-muted">{hint}</span>
    </label>
  );
}

function ResultPanel({ result }: { result: GeshuiResult }) {
  const tax = chosenTax(result);
  const net = annualNetYuan(result, tax);
  const january = result.withholding[0];
  const december = result.withholding[11];

  return (
    <div>
      <p className="text-xs tracking-[0.16em] text-paper/60">
        {result.bonus ? "全年税后（含年终奖）" : "全年税后"}
      </p>
      <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">
        {formatYuan(net)}
        <span className="ml-1 text-base font-medium text-paper/70">元</span>
      </p>
      <p className="mt-2 text-sm leading-6 text-paper/75">
        月均到手 {formatYuan(net / 12)} 元。这是把全年工资、年终奖和个税摊到 12 个月，不是每个月工资条上的数。
      </p>
      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-paper/15 pt-4">
        <div>
          <dt className="text-xs text-paper/60">全年应缴个税</dt>
          <dd className="mt-1 text-lg font-semibold tabular-nums">{formatYuan(tax)} 元</dd>
        </div>
        <div>
          <dt className="text-xs text-paper/60">月均个税</dt>
          <dd className="mt-1 text-lg font-semibold tabular-nums">
            {formatYuan(tax / 12)} 元
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-sm leading-6 text-paper/75">
        工资按累计预扣，1 月预扣 {formatYuan(january.monthTaxYuan)} 元，12 月预扣{" "}
        {formatYuan(december.monthTaxYuan)} 元。专项附加扣除只减少应纳税所得额，不会从到手工资里再扣一次。
      </p>
    </div>
  );
}

function Details({ result }: { result: GeshuiResult }) {
  const activeBracket =
    result.recommended === "combined"
      ? result.combinedTax.bracket
      : result.salaryTax.bracket;

  return (
    <div className="grid gap-4 lg:col-span-2">
      {result.bonus ? <BonusCompare result={result} /> : (
        <p className="text-sm leading-6 text-muted">
          填入年终奖后，可以对比单独计税和并入综合所得。单独计税政策执行至 2027 年 12 月 31 日。
        </p>
      )}

      <section aria-labelledby="tax-steps" className="rounded-2xl border border-line bg-card p-4 sm:p-5">
        <h2 id="tax-steps" className="text-lg font-semibold text-ink">
          计算明细
        </h2>
        <ol className="mt-3 grid gap-2 text-sm leading-6 text-ink">
          <Step>
            年工资 {formatYuan(result.annualSalaryYuan)} 元，年五险一金{" "}
            {formatYuan(result.annualInsuranceYuan)} 元，年专项附加扣除{" "}
            {formatYuan(result.annualSpecialYuan)} 元，基本减除费用{" "}
            {formatYuan(result.basicDeductionYuan)} 元。
          </Step>
          <Step>
            工资应纳税所得额 = {formatYuan(result.annualSalaryYuan)} −{" "}
            {formatYuan(result.annualInsuranceYuan)} −{" "}
            {formatYuan(result.annualSpecialYuan)} −{" "}
            {formatYuan(result.basicDeductionYuan)} ={" "}
            {formatYuan(result.salaryTax.taxableYuan)} 元。
          </Step>
          <Step>{taxSentence("工资个税", result.salaryTax.taxableYuan, result.salaryTax.taxYuan, result.salaryTax.bracket)}</Step>
          {result.bonus ? (
            <>
              <Step>
                并入综合所得后，应纳税所得额 ={" "}
                {formatYuan(result.salaryTax.taxableYuan)} +{" "}
                {formatYuan(result.bonus.bonusYuan)} ={" "}
                {formatYuan(result.combinedTax.taxableYuan)} 元。
                {taxSentence("", result.combinedTax.taxableYuan, result.combinedTax.taxYuan, result.combinedTax.bracket)}
              </Step>
              <Step>
                单独计税时，奖金 ÷ 12 = {formatYuan(result.bonus.monthlyEquivalentYuan)}{" "}
                元，对应月度税率 {formatPercent(result.bonus.bracket.rate)}，速算扣除{" "}
                {formatYuan(result.bonus.bracket.deduction)} 元。奖金个税 ={" "}
                {formatYuan(result.bonus.bonusYuan)} × {formatPercent(result.bonus.bracket.rate)} −{" "}
                {formatYuan(result.bonus.bracket.deduction)} ={" "}
                {formatYuan(result.bonus.taxYuan)} 元。加上工资个税后合计{" "}
                {formatYuan(result.separateTaxYuan)} 元。
              </Step>
            </>
          ) : null}
        </ol>
      </section>

      <RateTable
        title="综合所得税率表"
        caption="工资和并入综合所得的年终奖，都按全年应纳税所得额对上这一张表。"
        brackets={annualBrackets}
        active={activeBracket}
      />

      {result.bonus ? (
        <RateTable
          title="年终奖月度税率表"
          caption="单独计税时，用奖金除以 12 的商数查找税率，再乘回奖金全额。"
          brackets={monthlyBrackets}
          active={result.bonus.bracket}
        />
      ) : null}

      <WithholdingTable result={result} />
    </div>
  );
}

function Step({ children }: { children: ReactNode }) {
  return <li className="rounded-xl bg-paper px-3 py-2">{children}</li>;
}

function taxSentence(
  label: string,
  taxable: number,
  tax: number,
  bracket: TaxBracket | null,
): string {
  if (!bracket || taxable <= 0) {
    return `${label ? `${label}：` : ""}应纳税所得额没有超过扣除，这笔不用缴税。`;
  }
  const prefix = label ? `${label} = ` : "应纳税额 = ";
  return `${prefix}${formatYuan(taxable)} × ${formatPercent(bracket.rate)} − ${formatYuan(bracket.deduction)} = ${formatYuan(tax)} 元，适用「${bracket.label}」。`;
}

function BonusCompare({ result }: { result: GeshuiResult }) {
  const bonus = result.bonus;
  if (!bonus) return null;
  const combinedNet = annualNetYuan(result, result.combinedTax.taxYuan);
  const separateNet = annualNetYuan(result, result.separateTaxYuan);

  return (
    <section aria-labelledby="bonus-compare">
      <h2 id="bonus-compare" className="text-lg font-semibold text-ink">
        年终奖两种算法
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <CompareCard
          title="并入综合所得"
          tax={result.combinedTax.taxYuan}
          net={combinedNet}
          recommended={result.recommended === "combined"}
        />
        <CompareCard
          title="单独计税"
          tax={result.separateTaxYuan}
          net={separateNet}
          recommended={result.recommended === "separate"}
        />
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">
        {result.recommended === "same"
          ? "两种方式的全年税额相同。"
          : `${result.recommended === "separate" ? "单独计税" : "并入综合所得"}少缴 ${formatYuan(result.savingsYuan)} 元。`}
        {bonus.justCrossed
          ? `奖金除以 12 得到 ${formatYuan(bonus.monthlyEquivalentYuan)} 元，刚超过 ${formatYuan(bonus.bracket.above)} 元，单独计税跳到了 ${formatPercent(bonus.bracket.rate)}。把奖金控制在 ${formatYuan(bonus.bracket.above * 12)} 元以内，有时更省。`
          : ""}
        {" "}
        每人每年只能把一笔全年一次性奖金单独计税，不能拆开。
      </p>
    </section>
  );
}

function CompareCard({
  title,
  tax,
  net,
  recommended,
}: {
  title: string;
  tax: number;
  net: number;
  recommended: boolean;
}) {
  return (
    <article
      className={`rounded-2xl border bg-card p-4 ${
        recommended ? "border-cinnabar" : "border-line"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-ink">{title}</h3>
        {recommended ? (
          <span className="text-xs text-cinnabar">更省</span>
        ) : null}
      </div>
      <p className="mt-3 text-sm text-muted">全年个税</p>
      <p className="text-xl font-semibold tabular-nums text-ink">{formatYuan(tax)} 元</p>
      <p className="mt-2 text-sm text-muted">全年税后 {formatYuan(net)} 元</p>
    </article>
  );
}

function RateTable({
  title,
  caption,
  brackets,
  active,
}: {
  title: string;
  caption: string;
  brackets: TaxBracket[];
  active: TaxBracket | null;
}) {
  return (
    <section aria-labelledby={title} className="min-w-0">
      <h2 id={title} className="text-lg font-semibold text-ink">
        {title}
      </h2>
      <p className="mt-1 text-sm leading-6 text-muted">{caption}</p>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-card">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs text-muted">
              <th scope="col" className="px-3 py-3 font-medium">级数</th>
              <th scope="col" className="px-3 py-3 font-medium">应纳税所得额</th>
              <th scope="col" className="px-3 py-3 font-medium">税率</th>
              <th scope="col" className="px-3 py-3 font-medium">速算扣除（元）</th>
            </tr>
          </thead>
          <tbody>
            {brackets.map((bracket, index) => {
              const current = active === bracket;
              return (
                <tr
                  key={bracket.label}
                  className={`border-b border-line last:border-0 ${
                    current ? "bg-cinnabar/10" : ""
                  }`}
                >
                  <td className="px-3 py-2.5 tabular-nums">
                    {index + 1}
                    {current ? <span className="ml-2 text-xs text-cinnabar">当前</span> : null}
                  </td>
                  <td className="px-3 py-2.5">{bracket.label}</td>
                  <td className="px-3 py-2.5 tabular-nums">{formatPercent(bracket.rate)}</td>
                  <td className="px-3 py-2.5 tabular-nums">{formatYuan(bracket.deduction)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function WithholdingTable({ result }: { result: GeshuiResult }) {
  const total = result.withholding.reduce((sum, row) => sum + row.monthTaxYuan, 0);

  return (
    <section aria-labelledby="withholding-title">
      <h2 id="withholding-title" className="text-lg font-semibold text-ink">
        工资累计预扣
      </h2>
      <p className="mt-1 text-sm leading-6 text-muted">
        按每月收入和扣除不变估算，不含年终奖。12 个月预扣合计 {formatYuan(total)}{" "}
        元。本月税后 = 月收入 − 五险一金 − 本月预扣。
      </p>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-card">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs text-muted">
              <th scope="col" className="px-3 py-3 font-medium">月份</th>
              <th scope="col" className="px-3 py-3 font-medium">累计应纳税所得额</th>
              <th scope="col" className="px-3 py-3 font-medium">本月预扣（元）</th>
              <th scope="col" className="px-3 py-3 font-medium">本月税后（元）</th>
            </tr>
          </thead>
          <tbody>
            {result.withholding.map((row) => (
              <tr key={row.month} className="border-b border-line last:border-0">
                <th scope="row" className="px-3 py-2.5 font-medium tabular-nums">
                  {row.month}
                </th>
                <td className="px-3 py-2.5 tabular-nums">
                  {formatYuan(row.cumulativeTaxableYuan)}
                </td>
                <td className="px-3 py-2.5 tabular-nums">{formatYuan(row.monthTaxYuan)}</td>
                <td className="px-3 py-2.5 tabular-nums">{formatYuan(row.monthNetYuan)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
