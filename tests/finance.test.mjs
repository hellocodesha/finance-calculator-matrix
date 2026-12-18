import test from "node:test";
import assert from "node:assert/strict";
import { calculateMortgage, prepay } from "../src/lib/mortgage.ts";
import { calculateGeshui, salaryEstimate } from "../src/lib/geshui.ts";
import { calculateCompound } from "../src/lib/fuli.ts";

test("月薪正反推与个人实缴", () => {
  assert.deepEqual(salaryEstimate(15000,1500,1000,1500,false),
    { gross: 15000, annualNet: 145320, tax: 4680, monthlyNet: 12110 });
  assert.equal(salaryEstimate(12110,1500,1000,1500,true).gross, 15000);
  assert.equal(salaryEstimate(5000,0,0,0,false).tax, 0);
  assert.equal(salaryEstimate(800,1000,0,0,false), null);
  for (const aim of [0, 3200, 6200.05, 8000, 19000, 38000, 150000]) {
    const r = salaryEstimate(aim,1200,700,400,true);
    assert.ok(r.monthlyNet + 1e-8 >= aim);
    if (aim) assert.ok(salaryEstimate(r.gross - 0.01,1200,700,400,false).monthlyNet < aim);
  }
});
test("累计预扣、奖金分界", () => {
  const tax = annualBonusYuan => calculateGeshui({monthlySalaryYuan:20000,monthlyInsuranceYuan:3000,monthlySpecialYuan:2000,annualBonusYuan});
  assert.equal(tax(0).salaryTax.taxYuan, 9480);
  assert.equal(tax(0).withholding[3].monthTaxYuan, 580);
  assert.equal(tax(36000).bonus.taxYuan, 1080);
  assert.equal(tax(36001).bonus.taxYuan, 3390.1);
});
test("月供、贷款对比与零利率", () => {
  const loan = (years,annualRatePercent,method="equal-payment") =>
    calculateMortgage({ principalYuan:1000000, years, annualRatePercent, method });
  assert.equal(loan(30,3.5).firstPaymentCents,449045);
  assert.equal(loan(30,3.5,"equal-principal").firstPaymentCents,569445);
  assert.equal(loan(30,3).totalInterestCents - loan(20,3.5).totalInterestCents,12587152);
  assert.equal(loan(30,0).totalInterestCents,0);
  assert.equal(loan(20,3.5).rows.at(-1).balanceCents,0);
});
test("提前还款、零利率、一次结清", () => {
  const {original,reduced,shorter}=prepay(800000,240,3.5,100000);
  assert.equal(original.interest-reduced.interest,3919028);
  assert.equal(original.interest-shorter.interest,8970530);
  assert.equal(shorter.count,200);
  assert.deepEqual(prepay(800000,240,3.5,800000).reduced,{count:0,interest:0,first:0});
  assert.deepEqual(prepay(12000,12,0,3000).shorter,{count:9,interest:0,first:100000});
  assert.equal(prepay(10000,24,4,10001),null);
  assert.equal(prepay(10000,1,6,5000).reduced.interest,2500);
  for (const term of [1,6,120,360]) for (const percent of [0,2.4,3.5,6]) {
    const r=prepay(1000000,term,percent,0);
    assert.deepEqual(r.original,r.reduced);
    assert.deepEqual(r.original,r.shorter);
  }
});
test("按月复利，年末追加", () => {
  assert.equal(calculateCompound({principal:100000,annualRatePercent:4,years:10,annualContribution:12000,frequency:"month"}).finalAmount,293652.96);
});
