import type { ReactNode } from "react";

const format = new Intl.NumberFormat("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const yuan = (amount: number) => format.format(amount) + " 元";
export const cents = (amount: number) => yuan(amount / 100);
export const numeric = (s: string, decimals = 2) => {
  const value = s.trim();
  if (!/^\d+(\.\d*)?$/.test(value) || (value.split(".")[1]?.length ?? 0) > decimals) return NaN;
  return Number(value);
};

export const control = "mt-1.5 h-12 w-full min-w-0 rounded-xl border border-line bg-paper px-3 text-base text-ink focus:outline-cinnabar";
export function Field({ label, value, onChange, integer = false }: {
  label: string; value: string; onChange: (s: string) => void; integer?: boolean;
}) {
  return (
    <label className="block min-w-0 text-sm text-ink">
      {label}
      <input type="text" inputMode={integer ? "numeric" : "decimal"} autoComplete="off"
        className={control} value={value} onChange={e => onChange(e.target.value)} />
    </label>
  );
}

export function Estimate({ fields, children, reset }: {
  fields: ReactNode; children: ReactNode; reset: () => void;
}) {
  return (
    <div className="mt-6 grid scroll-mt-20 items-start gap-5 lg:grid-cols-[1fr_1fr]">
      <section className="min-w-0 rounded-2xl border border-line bg-card p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">填写条件</h2>
          <button type="button" onClick={reset} className="py-2 text-sm text-cinnabar underline-offset-4 hover:underline">恢复示例</button>
        </div>
        <div className="grid gap-4">{fields}</div>
      </section>
      <section aria-live="polite" aria-label="试算结果" className="min-w-0 rounded-2xl bg-ink p-4 text-white sm:p-6">
        {children}
      </section>
    </div>
  );
}

export function Result({ label, value, rows, children }: {
  label: string; value: string; rows: [string, string][]; children: ReactNode;
}) {
  return (
    <>
      <h2 className="text-sm text-slate-200">{label}</h2>
      <p className="mt-2 break-words text-3xl font-semibold tabular-nums">{value}</p>
      <dl className="mt-6 space-y-3">
        {rows.map(([title, amount]) => (
          <div key={title} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-white/20 pt-3 text-sm">
            <dt className="text-slate-200">{title}</dt><dd className="tabular-nums">{amount}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm leading-6 text-slate-200">{children}</p>
    </>
  );
}
