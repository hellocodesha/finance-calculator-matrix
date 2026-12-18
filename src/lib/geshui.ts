export type TaxBracket = {
  above: number;
  upTo: number;
  rate: number;
  deduction: number;
  label: string;
};

export const BASIC_DEDUCTION_MONTHLY = 5_000;
export const BASIC_DEDUCTION_ANNUAL = 60_000;

/** 综合所得年度税率表。不超过本档上限时使用该档。 */
export const annualBrackets: TaxBracket[] = [
  { above: 0, upTo: 36_000, rate: 0.03, deduction: 0, label: "不超过 36,000 元" },
  {
    above: 36_000,
    upTo: 144_000,
    rate: 0.1,
    deduction: 2_520,
    label: "超过 36,000 元至 144,000 元",
  },
  {
    above: 144_000,
    upTo: 300_000,
    rate: 0.2,
    deduction: 16_920,
    label: "超过 144,000 元至 300,000 元",
  },
  {
    above: 300_000,
    upTo: 420_000,
    rate: 0.25,
    deduction: 31_920,
    label: "超过 300,000 元至 420,000 元",
  },
  {
    above: 420_000,
    upTo: 660_000,
    rate: 0.3,
    deduction: 52_920,
    label: "超过 420,000 元至 660,000 元",
  },
  {
    above: 660_000,
    upTo: 960_000,
    rate: 0.35,
    deduction: 85_920,
    label: "超过 660,000 元至 960,000 元",
  },
  {
    above: 960_000,
    upTo: Number.POSITIVE_INFINITY,
    rate: 0.45,
    deduction: 181_920,
    label: "超过 960,000 元",
  },
];

/** 年终奖单独计税使用的按月换算税率表。 */
export const monthlyBrackets: TaxBracket[] = [
  { above: 0, upTo: 3_000, rate: 0.03, deduction: 0, label: "不超过 3,000 元" },
  {
    above: 3_000,
    upTo: 12_000,
    rate: 0.1,
    deduction: 210,
    label: "超过 3,000 元至 12,000 元",
  },
  {
    above: 12_000,
    upTo: 25_000,
    rate: 0.2,
    deduction: 1_410,
    label: "超过 12,000 元至 25,000 元",
  },
  {
    above: 25_000,
    upTo: 35_000,
    rate: 0.25,
    deduction: 2_660,
    label: "超过 25,000 元至 35,000 元",
  },
  {
    above: 35_000,
    upTo: 55_000,
    rate: 0.3,
    deduction: 4_410,
    label: "超过 35,000 元至 55,000 元",
  },
  {
    above: 55_000,
    upTo: 80_000,
    rate: 0.35,
    deduction: 7_160,
    label: "超过 55,000 元至 80,000 元",
  },
  {
    above: 80_000,
    upTo: Number.POSITIVE_INFINITY,
    rate: 0.45,
    deduction: 15_160,
    label: "超过 80,000 元",
  },
];

export type AppliedTax = {
  taxableYuan: number;
  taxYuan: number;
  bracket: TaxBracket | null;
};

export type WithholdingMonth = {
  month: number;
  cumulativeTaxableYuan: number;
  cumulativeTaxYuan: number;
  monthTaxYuan: number;
  monthNetYuan: number;
};

export type BonusTax = {
  bonusYuan: number;
  monthlyEquivalentYuan: number;
  taxYuan: number;
  bracket: TaxBracket;
  /** 奖金除以 12 后，距本档下限不超过 100 元。 */
  justCrossed: boolean;
};

export type GeshuiResult = {
  annualSalaryYuan: number;
  annualInsuranceYuan: number;
  annualSpecialYuan: number;
  basicDeductionYuan: number;
  salaryTax: AppliedTax;
  combinedTax: AppliedTax;
  bonus: BonusTax | null;
  separateTaxYuan: number;
  recommended: "same" | "combined" | "separate";
  savingsYuan: number;
  withholding: WithholdingMonth[];
};

function toCents(yuan: number): number {
  return Math.round(yuan * 100);
}

function toYuan(cents: number): number {
  return cents / 100;
}

function taxCents(taxableCents: number, bracket: TaxBracket): number {
  const percent = Math.round(bracket.rate * 100);
  return Math.max(
    0,
    Math.round((taxableCents * percent) / 100 - bracket.deduction * 100),
  );
}

function applyAnnual(taxableCents: number): AppliedTax {
  if (taxableCents <= 0) {
    return { taxableYuan: 0, taxYuan: 0, bracket: null };
  }
  const taxableYuan = taxableCents / 100;
  const bracket =
    annualBrackets.find((item) => taxableYuan <= item.upTo) ??
    annualBrackets[annualBrackets.length - 1];
  return {
    taxableYuan,
    taxYuan: toYuan(taxCents(taxableCents, bracket)),
    bracket,
  };
}

function applyBonus(bonusCents: number): BonusTax | null {
  if (bonusCents <= 0) return null;
  const monthlyEquivalentCents = bonusCents / 12;
  const bracket =
    monthlyBrackets.find((item) => monthlyEquivalentCents <= item.upTo * 100) ??
    monthlyBrackets[monthlyBrackets.length - 1];
  return {
    bonusYuan: toYuan(bonusCents),
    monthlyEquivalentYuan: toYuan(bonusCents) / 12,
    taxYuan: toYuan(taxCents(bonusCents, bracket)),
    bracket,
    justCrossed:
      bracket.above > 0 && monthlyEquivalentCents / 100 - bracket.above <= 100,
  };
}

export function calculateGeshui(input: {
  monthlySalaryYuan: number;
  monthlyInsuranceYuan: number;
  monthlySpecialYuan: number;
  annualBonusYuan: number;
}): GeshuiResult {
  const salaryCents = toCents(input.monthlySalaryYuan);
  const insuranceCents = toCents(input.monthlyInsuranceYuan);
  const specialCents = toCents(input.monthlySpecialYuan);
  const bonusCents = toCents(input.annualBonusYuan);
  const basicCents = BASIC_DEDUCTION_MONTHLY * 100;
  const monthlyDeductionCents = insuranceCents + specialCents + basicCents;
  const monthlyTaxableIncrease = salaryCents - monthlyDeductionCents;
  const salaryTaxableCents = Math.max(0, monthlyTaxableIncrease * 12);
  const combinedTaxableCents = Math.max(
    0,
    salaryCents * 12 + bonusCents - monthlyDeductionCents * 12,
  );

  const salaryTax = applyAnnual(salaryTaxableCents);
  const combinedTax = applyAnnual(combinedTaxableCents);
  const bonus = applyBonus(bonusCents);
  const separateTaxCents =
    toCents(salaryTax.taxYuan) + (bonus ? toCents(bonus.taxYuan) : 0);
  const combinedTaxCents = toCents(combinedTax.taxYuan);

  let recommended: GeshuiResult["recommended"] = "same";
  if (bonus) {
    if (separateTaxCents < combinedTaxCents) recommended = "separate";
    else if (combinedTaxCents < separateTaxCents) recommended = "combined";
  }

  const withholding: WithholdingMonth[] = [];
  let previousTaxCents = 0;
  for (let month = 1; month <= 12; month += 1) {
    const cumulativeTaxableCents = Math.max(0, monthlyTaxableIncrease * month);
    const cumulative = applyAnnual(cumulativeTaxableCents);
    const cumulativeTaxCents = toCents(cumulative.taxYuan);
    const monthTaxCents = cumulativeTaxCents - previousTaxCents;
    previousTaxCents = cumulativeTaxCents;
    withholding.push({
      month,
      cumulativeTaxableYuan: toYuan(cumulativeTaxableCents),
      cumulativeTaxYuan: cumulative.taxYuan,
      monthTaxYuan: toYuan(monthTaxCents),
      monthNetYuan: toYuan(salaryCents - insuranceCents - monthTaxCents),
    });
  }

  return {
    annualSalaryYuan: toYuan(salaryCents * 12),
    annualInsuranceYuan: toYuan(insuranceCents * 12),
    annualSpecialYuan: toYuan(specialCents * 12),
    basicDeductionYuan: BASIC_DEDUCTION_ANNUAL,
    salaryTax,
    combinedTax,
    bonus,
    separateTaxYuan: toYuan(separateTaxCents),
    recommended,
    savingsYuan: toYuan(Math.abs(separateTaxCents - combinedTaxCents)),
    withholding,
  };
}

export function annualNetYuan(result: GeshuiResult, taxYuan: number): number {
  return (
    result.annualSalaryYuan +
    (result.bonus?.bonusYuan ?? 0) -
    result.annualInsuranceYuan -
    taxYuan
  );
}

// All amounts passed to the solver are monthly, in yuan. Search whole cents
// for the smallest gross salary meeting the requested annual take-home pay.
export function salaryEstimate(amount: number, social: number, fund: number, special: number, reverse: boolean) {
  if ([amount, social, fund, special].some(x => !Number.isFinite(x) || x < 0 || x > 10_000_000)) return null;
  const paid = toCents(social) + toCents(fund);
  const calc = (gross: number) => {
    const tax = calculateGeshui({
      monthlySalaryYuan: toYuan(gross), monthlyInsuranceYuan: toYuan(paid),
      monthlySpecialYuan: special, annualBonusYuan: 0,
    }).salaryTax.taxYuan;
    const annualNet = (gross - paid) * 12 - toCents(tax);
    return { gross: toYuan(gross), annualNet: toYuan(annualNet), tax, monthlyNet: toYuan(annualNet) / 12 };
  };
  if (!reverse) return toCents(amount) < paid ? null : calc(toCents(amount));
  let min = paid;
  let max = paid + toCents(amount) * 2 + 1;
  while (min < max) {
    const mid = Math.floor((min + max) / 2);
    if (toCents(calc(mid).annualNet) < toCents(amount) * 12) min = mid + 1;
    else max = mid;
  }
  return calc(min);
}
