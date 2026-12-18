export type RepaymentMethod = "equal-payment" | "equal-principal";

export type ScheduleRow = {
  period: number;
  paymentCents: number;
  principalCents: number;
  interestCents: number;
  balanceCents: number;
};

export type MortgageInput = {
  principalYuan: number;
  years: number;
  annualRatePercent: number;
  method: RepaymentMethod;
};

export type MortgageResult = {
  method: RepaymentMethod;
  months: number;
  rows: ScheduleRow[];
  principalCents: number;
  firstPaymentCents: number;
  lastPaymentCents: number;
  totalPaymentCents: number;
  totalInterestCents: number;
  /** 等额本金时，第 1 期与第 2 期月供的差额。利率为 0 或只有 1 期时为 0。 */
  decreaseCents: number;
};

const MAX_YEARS = 30;
const MAX_RATE = 36;

export function calculateMortgage(input: MortgageInput): MortgageResult | null {
  const principalCents = Math.round(input.principalYuan * 100);
  const years = input.years;
  const rate = input.annualRatePercent;

  if (!Number.isInteger(years) || years < 1 || years > MAX_YEARS) return null;
  if (!Number.isFinite(principalCents) || principalCents <= 0) return null;
  if (!Number.isFinite(rate) || rate < 0 || rate > MAX_RATE) return null;

  const months = years * 12;
  const monthlyRate = rate / 100 / 12;
  const rows: ScheduleRow[] = [];
  let balance = principalCents;

  const levelPayment =
    monthlyRate === 0
      ? Math.round(principalCents / months)
      : Math.round(
          (principalCents * monthlyRate * (1 + monthlyRate) ** months) /
            ((1 + monthlyRate) ** months - 1),
        );

  const levelPrincipal = Math.round(principalCents / months);

  for (let period = 1; period <= months; period++) {
    const interestCents =
      monthlyRate === 0 ? 0 : Math.round(balance * monthlyRate);
    const isLast = period === months;
    let principalPart = isLast
      ? balance
      : input.method === "equal-payment"
        ? levelPayment - interestCents
        : levelPrincipal;

    if (principalPart > balance) principalPart = balance;
    if (!isLast && principalPart <= 0) return null;

    const paymentCents = principalPart + interestCents;
    balance -= principalPart;

    rows.push({
      period,
      paymentCents,
      principalCents: principalPart,
      interestCents,
      balanceCents: balance,
    });
  }

  const totalPaymentCents = rows.reduce((sum, row) => sum + row.paymentCents, 0);
  const first = rows[0];
  const second = rows[1];
  const last = rows[rows.length - 1];

  return {
    method: input.method,
    months,
    rows,
    principalCents,
    firstPaymentCents: first.paymentCents,
    lastPaymentCents: last.paymentCents,
    totalPaymentCents,
    totalInterestCents: totalPaymentCents - principalCents,
    decreaseCents:
      input.method === "equal-principal" && second
        ? first.paymentCents - second.paymentCents
        : 0,
  };
}

// Compare schedules just after a regular payment. Cash flows use integer cents.
export function prepay(balance: number, months: number, annualRate: number, amount: number) {
  if (![balance, annualRate, amount].every(Number.isFinite) || !Number.isInteger(months)
    || balance <= 0 || balance > 1e9 || amount < 0 || amount > balance
    || months < 1 || months > 360 || annualRate < 0 || annualRate > 36) return null;
  const rate = annualRate / 1200;
  const principal = Math.round(balance * 100);
  const remaining = principal - Math.round(amount * 100);
  const factor = rate === 0 ? 1 / months : rate / -Math.expm1(-months * Math.log1p(rate));
  const schedule = (start: number, due: number) => {
    let debt = start;
    let interest = 0;
    let count = 0;
    let first = 0;
    while (debt > 0 && count < months) {
      const charge = Math.round(debt * rate);
      const payment = count === months - 1 ? debt + charge : Math.min(debt + charge, due);
      if (payment <= charge) return null;
      if (!count) first = payment;
      debt -= payment - charge;
      interest += charge;
      count++;
    }
    return { count, interest, first };
  };
  const due = Math.round(principal * factor);
  const original = schedule(principal, due);
  const reduced = schedule(remaining, Math.round(remaining * factor));
  const shorter = schedule(remaining, due);
  if (!principal || !original || !reduced || !shorter) return null;
  return { original, reduced, shorter, remaining };
}
