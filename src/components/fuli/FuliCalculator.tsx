"use client";

import { useMemo, useState } from "react";
import {
  calculateCompound,
  type CompoundFrequency,
  type CompoundResult,
} from "@/lib/fuli";

type Calculation =
  | { ok: true; result: CompoundResult }
  | { ok: false; message: string };

const frequencyOptions: { value: CompoundFrequency; label: string }[] = [
  { value: "year", label: "按年" },
  { value: "month", label: "按月" },
  { value: "day", label: "按日" },
];

function formatYuan(yuan: number): string {
  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(yuan);
}

function parseDecimal(text: string): number | null {
  const normalized = text.replace(/,/g, "").trim();
  if (!normalized) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

export function FuliCalculator() {
  const [principalText, setPrincipalText] = useState("100000");
  const [rateText, setRateText] = useState("4");
  const [yearsText, setYearsText] = useState("10");
  const [contributionText, setContributionText] = useState("12000");
  const [frequency, setFrequency] = useState<CompoundFrequency>("month");

  const parsed = useMemo((): Calculation => {
    const principal = parseDecimal(principalText);
    const rate = parseDecimal(rateText);
    const years = parseDecimal(yearsText);
    const contribution = parseDecimal(contributionText);

    if (principal === null || principal <= 0 || principal > 1_000_000_000) {
      return { ok: false, message: "本金请填大于 0、不超过 10 亿的数字。" };
    }
    if (rate === null || rate < 0 || rate > 30) {
      return { ok: false, message: "年利率请填 0 到 30 之间的数字。" };
    }
    if (years === null || !Number.isInteger(years) || years < 1 || years > 50) {
      return { ok: false, message: "投资年限请填 1 到 50 的整数。" };
    }
    if (contribution === null || contribution < 0 || contribution > 100_000_000) {
      return { ok: false, message: "每年追加请填 0 到 1 亿之间的数字，不追加就填 0。" };
    }

    return {
      ok: true,
      result: calculateCompound({
        principal,
        annualRatePercent: rate,
        years,
        annualContribution: contribution,
        frequency,
      }),
    };
  }, [principalText, rateText, yearsText, contributionText, frequency]);

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.9fr)] lg:items-start">
      <form
        className="rounded-2xl border border-line bg-card p-4 sm:p-5"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid gap-4">
          <Field
            id="principal"
            label="本金"
            hint="单位：元。默认 10 万元，只作示例。"
            value={principalText}
            onChange={setPrincipalText}
          />
          <Field
            id="annual-rate"
            label="年利率"
            hint="单位：%。填 4 表示年利率 4%，默认值不是预期收益率。"
            value={rateText}
            onChange={setRateText}
          />
          <div>
            <Field
              id="years"
              label="投资年限"
              hint="单位：年，可填 1–50。"
              value={yearsText}
              onChange={setYearsText}
            />
            <div className="mt-2 grid grid-cols-4 gap-2">
              {["5", "10", "20", "30"].map((years) => (
                <button
                  key={years}
                  type="button"
                  onClick={() => setYearsText(years)}
                  className={`h-9 rounded-full border text-sm ${
                    yearsText === years
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-ink"
                  }`}
                >
                  {years} 年
                </button>
              ))}
            </div>
          </div>
          <Field
            id="contribution"
            label="每年追加金额"
            hint="单位：元。在每年年末计入，当年不再计息。不追加就填 0。"
            value={contributionText}
            onChange={setContributionText}
          />
          <fieldset>
            <legend className="text-sm font-medium text-ink">复利频率</legend>
            <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-full border border-line p-1">
              {frequencyOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={frequency === option.value}
                  onClick={() => setFrequency(option.value)}
                  className={`h-11 rounded-full text-sm font-medium ${
                    frequency === option.value ? "bg-ink text-paper" : "text-ink"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-5 text-muted">
              按年结息 1 次，按月 12 次，按日按 365 天。年利率不变时，结息越勤，期末金额通常略高。
            </p>
          </fieldset>
        </div>
      </form>

      <section aria-live="polite" className="rounded-2xl bg-ink px-5 py-5 text-paper">
        {parsed.ok ? (
          <ResultPanel result={parsed.result} />
        ) : (
          <div>
            <h2 className="text-lg font-semibold">还不能计算</h2>
            <p className="mt-2 text-sm leading-6 text-paper/75">{parsed.message}</p>
          </div>
        )}
      </section>

      {parsed.ok ? <ReturnCurve result={parsed.result} /> : null}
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

function ResultPanel({ result }: { result: CompoundResult }) {
  const frequencyLabel =
    result.frequency === "year" ? "按年" : result.frequency === "month" ? "按月" : "按日";

  return (
    <div>
      <p className="text-xs tracking-[0.16em] text-paper/60">
        最终金额 · {frequencyLabel}复利
      </p>
      <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">
        {formatYuan(result.finalAmount)}
        <span className="ml-1 text-base font-medium text-paper/70">元</span>
      </p>
      <p className="mt-2 text-sm leading-6 text-paper/75">
        累计投入 {formatYuan(result.totalInvested)} 元，其中本金{" "}
        {formatYuan(result.principal)} 元，追加 {formatYuan(result.totalContribution)} 元。
      </p>
      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-paper/15 pt-4">
        <div>
          <dt className="text-xs text-paper/60">总收益</dt>
          <dd className="mt-1 text-lg font-semibold tabular-nums">
            {formatYuan(result.profit)} 元
          </dd>
        </div>
        <div>
          <dt className="text-xs text-paper/60">收益 / 投入</dt>
          <dd className="mt-1 text-lg font-semibold tabular-nums">
            {formatYuan((result.profit / result.totalInvested) * 100)}%
          </dd>
        </div>
      </dl>
    </div>
  );
}

function ReturnCurve({ result }: { result: CompoundResult }) {
  const width = 640;
  const height = 200;
  const padX = 12;
  const padTop = 16;
  const padBottom = 12;
  const max = Math.max(...result.points.map((point) => point.balance), 1) * 1.08;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;
  const coords = result.points.map((point, index) => {
    const x =
      padX +
      (result.points.length === 1 ? innerW / 2 : (index / (result.points.length - 1)) * innerW);
    const y = padTop + (1 - point.balance / max) * innerH;
    return { x, y };
  });
  const line = coords
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(2)},${point.y.toFixed(2)}`)
    .join(" ");
  const baseline = padTop + innerH;
  const area = `${line} L${coords[coords.length - 1].x.toFixed(2)},${baseline} L${coords[0].x.toFixed(2)},${baseline} Z`;
  const last = result.points[result.points.length - 1];

  return (
    <section className="lg:col-span-2" aria-labelledby="return-curve">
      <h2 id="return-curve" className="text-lg font-semibold text-ink">
        收益曲线
      </h2>
      <p className="mt-1 text-sm leading-6 text-muted">
        横轴是年份，纵轴从 0 到期末金额。追加在每年年末计入。
      </p>
      <div className="mt-3 rounded-2xl border border-line bg-card p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`收益曲线，从第 0 年 ${formatYuan(result.principal)} 元到第 ${last.year} 年 ${formatYuan(result.finalAmount)} 元`}
          className="h-48 w-full"
        >
          <path d={area} fill="#f4e7e5" />
          <path d={line} fill="none" stroke="#8d3b34" strokeWidth="3" strokeLinejoin="round" />
        </svg>
        <div className="mt-1 flex justify-between gap-3 text-xs text-muted">
          <span>第 0 年 {formatYuan(result.principal)} 元</span>
          <span>
            第 {last.year} 年 {formatYuan(result.finalAmount)} 元
          </span>
        </div>
      </div>
    </section>
  );
}
