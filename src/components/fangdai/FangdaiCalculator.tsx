"use client";

import { Fragment, useMemo, useState } from "react";
import {
  calculateMortgage,
  type MortgageResult,
  type RepaymentMethod,
} from "@/lib/mortgage";

const PAGE_SIZE = 12;

type RateMode = "direct" | "lpr";

type ReadyCalculation = {
  ok: true;
  amount: number;
  years: number;
  annualRate: number;
  active: MortgageResult;
  equalPayment: MortgageResult;
  equalPrincipal: MortgageResult;
};

type Calculation = ReadyCalculation | { ok: false; message: string };

function formatAmount(cents: number): string {
  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

function formatRate(percent: number): string {
  return new Intl.NumberFormat("zh-CN", {
    maximumFractionDigits: 4,
  }).format(percent);
}

function parseDecimal(text: string): number | null {
  const normalized = text.replace(/,/g, "").trim();
  if (!normalized) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

function wanLabel(yuan: number): string {
  return `约 ${new Intl.NumberFormat("zh-CN", {
    maximumFractionDigits: 2,
  }).format(yuan / 10000)} 万元`;
}

export function FangdaiCalculator() {
  const [amountText, setAmountText] = useState("1000000");
  const [yearsText, setYearsText] = useState("30");
  const [rateText, setRateText] = useState("3.5");
  const [lprText, setLprText] = useState("3.5");
  const [bpText, setBpText] = useState("0");
  const [method, setMethod] = useState<RepaymentMethod>("equal-payment");
  const [rateMode, setRateMode] = useState<RateMode>("direct");
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);

  const parsed = useMemo((): Calculation => {
    const amount = parseDecimal(amountText);
    const years = parseDecimal(yearsText);
    const directRate = parseDecimal(rateText);
    const lpr = parseDecimal(lprText);
    const bp = parseDecimal(bpText);

    if (amount === null || amount <= 0) {
      return { ok: false, message: "请输入大于 0 的贷款总额。" };
    }
    if (amount > 100_000_000) {
      return { ok: false, message: "贷款总额请控制在 1 亿元以内。" };
    }
    if (years === null || !Number.isInteger(years) || years < 1 || years > 30) {
      return { ok: false, message: "贷款年限请填 1 到 30 的整数。" };
    }

    let annualRate: number;
    if (rateMode === "direct") {
      if (directRate === null || directRate < 0 || directRate > 36) {
        return { ok: false, message: "年利率请填 0 到 36 之间的数字。" };
      }
      annualRate = directRate;
    } else {
      if (lpr === null || lpr < 0 || lpr > 36) {
        return { ok: false, message: "LPR 请填 0 到 36 之间的数字。" };
      }
      if (bp === null || !Number.isInteger(bp) || bp < -1000 || bp > 1000) {
        return { ok: false, message: "基点请填 -1000 到 1000 之间的整数，没有加点就填 0。" };
      }
      annualRate = lpr + bp / 100;
      if (annualRate < 0 || annualRate > 36) {
        return { ok: false, message: "LPR 加减基点后的执行利率需要落在 0 到 36 之间。" };
      }
    }

    const shared = {
      principalYuan: amount,
      years,
      annualRatePercent: annualRate,
    };
    const equalPayment = calculateMortgage({
      ...shared,
      method: "equal-payment",
    });
    const equalPrincipal = calculateMortgage({
      ...shared,
      method: "equal-principal",
    });
    if (!equalPayment || !equalPrincipal) {
      return { ok: false, message: "这组数字无法摊完本金，请调整年限或年利率。" };
    }

    return {
      ok: true,
      amount,
      years,
      annualRate,
      active: method === "equal-payment" ? equalPayment : equalPrincipal,
      equalPayment,
      equalPrincipal,
    };
  }, [amountText, yearsText, rateText, lprText, bpText, method, rateMode]);

  const active = parsed.ok ? parsed.active : null;
  const pageCount = active ? Math.ceil(active.rows.length / PAGE_SIZE) : 1;
  const safePage = Math.min(page, Math.max(pageCount - 1, 0));

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.9fr)] lg:items-start">
      <form
        className="rounded-2xl border border-line bg-card p-4 sm:p-5"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid gap-4">
          <label className="block" htmlFor="loan-amount">
            <span className="text-sm font-medium text-ink">贷款总额</span>
            <input
              id="loan-amount"
              inputMode="decimal"
              autoComplete="off"
              value={amountText}
              onChange={(event) => {
                setAmountText(event.target.value);
                setPage(0);
              }}
              className="mt-1.5 h-12 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none focus:border-cinnabar"
            />
            <span className="mt-1 block text-xs leading-5 text-muted">
              单位：元
              {parsed.ok ? ` · ${wanLabel(parsed.amount)}` : ""}
              。默认 100 万元，只作示例。
            </span>
          </label>

          <div>
            <label className="block" htmlFor="loan-years">
              <span className="text-sm font-medium text-ink">贷款年限</span>
              <input
                id="loan-years"
                inputMode="numeric"
                autoComplete="off"
                value={yearsText}
                onChange={(event) => {
                  setYearsText(event.target.value);
                  setPage(0);
                }}
                className="mt-1.5 h-12 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none focus:border-cinnabar"
              />
              <span className="mt-1 block text-xs leading-5 text-muted">
                单位：年，可填 1–30。
              </span>
            </label>
            <div className="mt-2 flex gap-2">
              {["10", "20", "30"].map((years) => (
                <button
                  key={years}
                  type="button"
                  onClick={() => {
                    setYearsText(years);
                    setPage(0);
                  }}
                  className={`h-9 flex-1 rounded-full border text-sm ${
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

          <fieldset>
            <legend className="text-sm font-medium text-ink">还款方式</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-full border border-line p-1">
              <Segment
                pressed={method === "equal-payment"}
                onClick={() => {
                  setMethod("equal-payment");
                  setPage(0);
                }}
              >
                等额本息
              </Segment>
              <Segment
                pressed={method === "equal-principal"}
                onClick={() => {
                  setMethod("equal-principal");
                  setPage(0);
                }}
              >
                等额本金
              </Segment>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-medium text-ink">利率</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-full border border-line p-1">
              <Segment
                pressed={rateMode === "direct"}
                onClick={() => setRateMode("direct")}
              >
                直接填年利率
              </Segment>
              <Segment
                pressed={rateMode === "lpr"}
                onClick={() => setRateMode("lpr")}
              >
                按 LPR 加点
              </Segment>
            </div>

            {rateMode === "direct" ? (
              <label className="mt-3 block" htmlFor="annual-rate">
                <span className="text-sm text-ink">年利率</span>
                <input
                  id="annual-rate"
                  inputMode="decimal"
                  autoComplete="off"
                  value={rateText}
                  onChange={(event) => {
                    setRateText(event.target.value);
                    setPage(0);
                  }}
                  className="mt-1.5 h-12 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none focus:border-cinnabar"
                />
                <span className="mt-1 block text-xs leading-5 text-muted">
                  单位：%。填 3.5 表示年利率 3.5%，默认值不是当前 LPR。
                </span>
              </label>
            ) : (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block" htmlFor="lpr-rate">
                  <span className="text-sm text-ink">LPR</span>
                  <input
                    id="lpr-rate"
                    inputMode="decimal"
                    autoComplete="off"
                    value={lprText}
                    onChange={(event) => {
                      setLprText(event.target.value);
                      setPage(0);
                    }}
                    className="mt-1.5 h-12 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none focus:border-cinnabar"
                  />
                  <span className="mt-1 block text-xs leading-5 text-muted">
                    单位：%。请填写你合同对应期限的报价。
                  </span>
                </label>
                <label className="block" htmlFor="lpr-bp">
                  <span className="text-sm text-ink">基点</span>
                  <input
                    id="lpr-bp"
                    inputMode="numeric"
                    autoComplete="off"
                    value={bpText}
                    onChange={(event) => {
                      setBpText(event.target.value);
                      setPage(0);
                    }}
                    className="mt-1.5 h-12 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none focus:border-cinnabar"
                  />
                  <span className="mt-1 block text-xs leading-5 text-muted">
                    可为负数。1 基点 = 0.01%。
                  </span>
                </label>
              </div>
            )}

            <p className="mt-3 text-xs leading-5 text-muted">
              {parsed.ok
                ? parsed.years > 5
                  ? "当前年限超过 5 年，银行一般参考 5 年期以上 LPR。"
                  : "当前年限在 5 年及以内，银行一般参考 1 年期 LPR。"
                : "超过 5 年的商业房贷一般参考 5 年期以上 LPR，5 年及以内一般参考 1 年期 LPR。"}
              加点在重定价日可能调整。本页按现在的执行利率测算整个期限，不会自动改用以后公布的新利率。
              {parsed.ok && rateMode === "lpr"
                ? ` 当前执行利率 ${formatRate(parsed.annualRate)}%。`
                : ""}
            </p>
          </fieldset>
        </div>
      </form>

      <section
        aria-live="polite"
        className="rounded-2xl bg-ink px-5 py-5 text-paper"
      >
        {parsed.ok ? (
          <ResultPanel
            result={parsed.active}
            annualRate={parsed.annualRate}
            equalPayment={parsed.equalPayment}
            equalPrincipal={parsed.equalPrincipal}
          />
        ) : (
          <div>
            <h2 className="text-lg font-semibold">还不能计算</h2>
            <p className="mt-2 text-sm leading-6 text-paper/75">{parsed.message}</p>
          </div>
        )}
      </section>

      {active ? (
        <Schedule
          result={active}
          expanded={expanded}
          page={safePage}
          pageCount={pageCount}
          onToggle={() => {
            setExpanded((value) => !value);
            setPage(0);
          }}
          onPage={setPage}
        />
      ) : null}
    </div>
  );
}

function Segment({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`h-11 rounded-full px-2 text-sm font-medium ${
        pressed ? "bg-ink text-paper" : "text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function ResultPanel({
  result,
  annualRate,
  equalPayment,
  equalPrincipal,
}: {
  result: MortgageResult;
  annualRate: number;
  equalPayment: MortgageResult;
  equalPrincipal: MortgageResult;
}) {
  const isLevel = result.method === "equal-payment";
  const interestGap =
    equalPayment.totalInterestCents - equalPrincipal.totalInterestCents;

  return (
    <div>
      <p className="text-xs tracking-[0.16em] text-paper/60">
        {isLevel ? "月供" : "首月月供"} · 年利率 {formatRate(annualRate)}%
      </p>
      <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">
        {formatAmount(result.firstPaymentCents)}
        <span className="ml-1 text-base font-medium text-paper/70">元</span>
      </p>
      {!isLevel ? (
        <p className="mt-2 text-sm leading-6 text-paper/75">
          末月月供 {formatAmount(result.lastPaymentCents)} 元
          {result.decreaseCents > 0
            ? `，每月大约少 ${formatAmount(result.decreaseCents)} 元`
            : ""}
          。
        </p>
      ) : result.firstPaymentCents !== result.lastPaymentCents ? (
        <p className="mt-2 text-sm leading-6 text-paper/75">
          末月因四舍五入为 {formatAmount(result.lastPaymentCents)} 元。
        </p>
      ) : (
        <p className="mt-2 text-sm leading-6 text-paper/75">
          利率不变时，每个月还款金额相同。
        </p>
      )}

      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-paper/15 pt-4">
        <div>
          <dt className="text-xs text-paper/60">总利息</dt>
          <dd className="mt-1 text-lg font-semibold tabular-nums">
            {formatAmount(result.totalInterestCents)} 元
          </dd>
        </div>
        <div>
          <dt className="text-xs text-paper/60">总还款额</dt>
          <dd className="mt-1 text-lg font-semibold tabular-nums">
            {formatAmount(result.totalPaymentCents)} 元
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-sm leading-6 text-paper/75">
        {interestGap === 0
          ? "同样的本金、年限和利率下，两种方式的总利息相同。"
          : interestGap > 0
            ? `同样的本金、年限和利率下，等额本金比等额本息少付利息 ${formatAmount(interestGap)} 元。`
            : `同样的本金、年限和利率下，等额本息比等额本金少付利息 ${formatAmount(-interestGap)} 元。`}
      </p>
    </div>
  );
}

function Schedule({
  result,
  expanded,
  page,
  pageCount,
  onToggle,
  onPage,
}: {
  result: MortgageResult;
  expanded: boolean;
  page: number;
  pageCount: number;
  onToggle: () => void;
  onPage: (page: number) => void;
}) {
  const hiddenCount = Math.max(result.rows.length - 15, 0);
  const collapsed =
    hiddenCount > 0
      ? [...result.rows.slice(0, 12), ...result.rows.slice(-3)]
      : result.rows;
  const rows = expanded
    ? result.rows.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)
    : collapsed;
  const showGap = !expanded && hiddenCount > 0;

  return (
    <section className="lg:col-span-2" aria-labelledby="schedule-title">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="schedule-title" className="text-lg font-semibold text-ink">
            还款计划
          </h2>
          <p className="mt-1 text-sm text-muted">
            共 {result.months} 期。默认显示前 12 期和最后 3 期。
          </p>
        </div>
        {result.rows.length > 15 ? (
          <button
            type="button"
            onClick={onToggle}
            className="h-11 rounded-full border border-line bg-card px-4 text-sm text-ink"
          >
            {expanded ? "收起，只看首尾" : `展开全部 ${result.months} 期`}
          </button>
        ) : null}
      </div>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-card">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <caption className="sr-only">
            {result.method === "equal-payment" ? "等额本息" : "等额本金"}
            还款计划，金额单位为元
          </caption>
          <thead>
            <tr className="border-b border-line text-xs text-muted">
              <th scope="col" className="px-3 py-3 font-medium">
                期数
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                月供（元）
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                本金（元）
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                利息（元）
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                剩余本金（元）
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <Fragment key={row.period}>
                {showGap && index === 12 ? (
                  <tr className="border-b border-line">
                    <td
                      colSpan={5}
                      className="px-3 py-3 text-center text-xs text-muted"
                    >
                      中间省略 {hiddenCount} 期
                    </td>
                  </tr>
                ) : null}
                <tr className="border-b border-line last:border-0">
                  <th scope="row" className="px-3 py-2.5 font-medium tabular-nums">
                    {row.period}
                  </th>
                  <td className="px-3 py-2.5 tabular-nums">
                    {formatAmount(row.paymentCents)}
                  </td>
                  <td className="px-3 py-2.5 tabular-nums">
                    {formatAmount(row.principalCents)}
                  </td>
                  <td className="px-3 py-2.5 tabular-nums">
                    {formatAmount(row.interestCents)}
                  </td>
                  <td className="px-3 py-2.5 tabular-nums">
                    {formatAmount(row.balanceCents)}
                  </td>
                </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {expanded && pageCount > 1 ? (
        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onPage(page - 1)}
            disabled={page === 0}
            className="h-11 rounded-full border border-line bg-card px-4 text-sm text-ink disabled:opacity-40"
          >
            上一页
          </button>
          <p className="text-sm text-muted">
            第 {page + 1} / {pageCount} 页
          </p>
          <button
            type="button"
            onClick={() => onPage(page + 1)}
            disabled={page >= pageCount - 1}
            className="h-11 rounded-full border border-line bg-card px-4 text-sm text-ink disabled:opacity-40"
          >
            下一页
          </button>
        </div>
      ) : null}
    </section>
  );
}
