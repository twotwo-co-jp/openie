import { describe, expect, it } from "vitest";
import { calcEstimate, calcInvestment, calcTax, calcTaxRange, calcYield, loanMonthlyYen, positionInRange } from "./index";

describe("loanMonthlyYen", () => {
  it("handles zero rate", () => {
    expect(loanMonthlyYen(36_000_000, 0, 30)).toBeCloseTo(100_000);
  });
  it("matches a known annuity value", () => {
    // 5,000万円 / 年1.2% / 35年 → P·m/(1-(1+m)^-n) ≒ 145,851円（手計算で検証済み）
    expect(loanMonthlyYen(50_000_000, 0.012, 35)).toBeCloseTo(145_851, 0);
  });
  it("returns 0 for no principal", () => {
    expect(loanMonthlyYen(0, 0.01, 35)).toBe(0);
  });
});

describe("calcTax", () => {
  it("clamps loan to price", () => {
    const r = calcTax({ priceMan: 3000, type: "used", loanMan: 9000, rate: 0.01, years: 35 });
    expect(r.loanMan).toBe(3000);
  });
  it("has no broker fee for new homes", () => {
    const r = calcTax({ priceMan: 6000, type: "new", loanMan: 0, rate: 0.01, years: 35 });
    expect(r.brokerFeeMan).toBe(0);
  });
  it("applies the statutory broker cap incl. tax for used", () => {
    const r = calcTax({ priceMan: 6000, type: "used", loanMan: 0, rate: 0.01, years: 35 });
    expect(r.brokerFeeMan).toBeCloseTo((6000 * 0.03 + 6) * 1.1);
  });
});

describe("calcTaxRange", () => {
  it("keeps lo <= hi for every range", () => {
    const r = calcTaxRange({ priceMan: 6000, type: "used", loanMan: 5000, rate: 0.012, years: 35 });
    for (const x of [r.acquisitionTaxMan, r.registrationTaxMan, r.feesMan, r.annualPropertyTaxMan]) {
      expect(x.lo).toBeLessThanOrEqual(x.hi);
    }
  });
  it("brackets the point estimate of calcTax", () => {
    const input = { priceMan: 6000, type: "used", loanMan: 5000, rate: 0.012, years: 35 } as const;
    const p = calcTax(input);
    const r = calcTaxRange(input);
    expect(p.feesMan).toBeGreaterThanOrEqual(r.feesMan.lo);
    expect(p.feesMan).toBeLessThanOrEqual(r.feesMan.hi);
    expect(p.annualPropertyTaxMan).toBeGreaterThanOrEqual(r.annualPropertyTaxMan.lo);
    expect(p.annualPropertyTaxMan).toBeLessThanOrEqual(r.annualPropertyTaxMan.hi);
  });
  it("keeps the loan payment exact", () => {
    const r = calcTaxRange({ priceMan: 5000, type: "used", loanMan: 5000, rate: 0.012, years: 35 });
    expect(r.monthlyYen).toBeCloseTo(145_851, 0);
  });
});

describe("calcYield", () => {
  it("computes gross yield", () => {
    const r = calcYield({
      priceMan: 5000, monthlyRentMan: 25, vacancy: 0, mgmtRate: 0,
      repairMonthlyMan: 0, propertyTaxMan: 0, taxRate: 0.2,
    });
    expect(r.grossPct).toBeCloseTo(6);
    expect(r.afterTaxPct).toBeCloseTo(4.8);
  });
  it("does not tax a loss", () => {
    const r = calcYield({
      priceMan: 5000, monthlyRentMan: 5, vacancy: 0, mgmtRate: 0,
      repairMonthlyMan: 10, propertyTaxMan: 0, taxRate: 0.3,
    });
    expect(r.cashFlowAfterTaxMan).toBe(r.cashFlowMan);
  });
});

describe("calcInvestment", () => {
  const base = {
    priceMan: 5000, monthlyRentMan: 25, vacancy: 0.1, mgmtRate: 0.05,
    repairMonthlyMan: 1, propertyTaxMan: 12, loanMan: 0, rate: 0.015, years: 30,
  };
  it("computes yields without a loan", () => {
    const r = calcInvestment(base);
    expect(r.grossPct).toBeCloseTo(6);
    // 収入 300×0.9=270、経費 270×0.05+12+12=37.5、NOI 232.5
    expect(r.noiMan).toBeCloseTo(232.5);
    expect(r.netPct).toBeCloseTo(4.65);
    expect(r.annualDebtMan).toBe(0);
    expect(r.dscr).toBeNull();
    expect(r.cashFlowMan).toBeCloseTo(232.5);
  });
  it("subtracts loan repayment from cash flow", () => {
    const r = calcInvestment({ ...base, loanMan: 4000 });
    const debt = (loanMonthlyYen(40_000_000, 0.015, 30) * 12) / 10_000;
    expect(r.annualDebtMan).toBeCloseTo(debt);
    expect(r.cashFlowMan).toBeCloseTo(232.5 - debt);
    expect(r.equityMan).toBe(1000);
    expect(r.dscr).toBeCloseTo(232.5 / debt);
  });
  it("clamps the loan to the price and handles zero equity", () => {
    const r = calcInvestment({ ...base, loanMan: 9999 });
    expect(r.loanMan).toBe(5000);
    expect(r.equityYieldPct).toBeNull();
  });
});

describe("calcEstimate", () => {
  const base = { unitMan: 100, sampleCount: 400, type: "mansion" as const, sizeSqm: 70, ageYears: 0, walkMinutes: 5 };
  it("returns a range around the midpoint", () => {
    const r = calcEstimate(base)!;
    expect(r.midMan).toBeCloseTo(7000);
    expect(r.loMan).toBeLessThan(r.midMan);
    expect(r.hiMan).toBeGreaterThan(r.midMan);
  });
  it("refuses to estimate with too few samples", () => {
    expect(calcEstimate({ ...base, sampleCount: 5 })).toBeNull();
  });
  it("widens the range as samples drop", () => {
    expect(calcEstimate({ ...base, sampleCount: 100 })!.spread).toBeGreaterThan(calcEstimate(base)!.spread);
  });
  it("positions a listing within the range", () => {
    const r = calcEstimate(base)!;
    expect(positionInRange(r.midMan, r)).toBe("mid");
    expect(positionInRange(r.loMan - 1, r)).toBe("below");
    expect(positionInRange(r.hiMan + 1, r)).toBe("above");
  });
});
