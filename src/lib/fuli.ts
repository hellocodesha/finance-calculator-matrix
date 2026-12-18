export type CompoundFrequency = "year" | "month" | "day";

export const frequencyPeriods: Record<CompoundFrequency, number> = {
  year: 1,
  month: 12,
  day: 365,
};

export type CompoundPoint = {
  year: number;
  balance: number;
};

export type CompoundResult = {
  frequency: CompoundFrequency;
  periodsPerYear: number;
  points: CompoundPoint[];
  finalAmount: number;
  principal: number;
  annualContribution: number;
  totalContribution: number;
  totalInvested: number;
  profit: number;
};

function roundYuan(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculateCompound(input: {
  principal: number;
  annualRatePercent: number;
  years: number;
  annualContribution: number;
  frequency: CompoundFrequency;
}): CompoundResult {
  const periodsPerYear = frequencyPeriods[input.frequency];
  const periodicRate = input.annualRatePercent / 100 / periodsPerYear;
  const yearlyGrowth = (1 + periodicRate) ** periodsPerYear;

  const points: CompoundPoint[] = [{ year: 0, balance: input.principal }];
  let balance = input.principal;
  for (let year = 1; year <= input.years; year += 1) {
    balance = balance * yearlyGrowth + input.annualContribution;
    points.push({ year, balance });
  }

  const totalContribution = input.annualContribution * input.years;
  const totalInvested = input.principal + totalContribution;

  return {
    frequency: input.frequency,
    periodsPerYear,
    points,
    finalAmount: roundYuan(balance),
    principal: roundYuan(input.principal),
    annualContribution: roundYuan(input.annualContribution),
    totalContribution: roundYuan(totalContribution),
    totalInvested: roundYuan(totalInvested),
    profit: roundYuan(balance - totalInvested),
  };
}
