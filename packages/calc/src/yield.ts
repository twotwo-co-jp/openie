export interface YieldInput {
  priceMan: number;
  /** 満室時の月額賃料（万円） */
  monthlyRentMan: number;
  /** 空室率（0–1） */
  vacancy: number;
  /** 管理委託料（賃料比 0–1） */
  mgmtRate: number;
  /** 修繕積立・その他（万円/月） */
  repairMonthlyMan: number;
  /** 固定資産税など（万円/年） */
  propertyTaxMan: number;
  /** 所得税＋住民税の実効税率（0–1） */
  taxRate: number;
}

export interface YieldResult {
  grossPct: number;
  netPct: number;
  afterTaxPct: number;
  incomeMan: number;
  expenseMan: number;
  cashFlowMan: number;
  cashFlowAfterTaxMan: number;
}

export function calcYield(i: YieldInput): YieldResult {
  const gross = i.monthlyRentMan * 12;
  const income = gross * (1 - i.vacancy);
  const expense = income * i.mgmtRate + i.repairMonthlyMan * 12 + i.propertyTaxMan;
  const cf = income - expense;
  const cfAfter = cf > 0 ? cf * (1 - i.taxRate) : cf;
  const pct = (v: number) => (i.priceMan > 0 ? (v / i.priceMan) * 100 : 0);
  return {
    grossPct: pct(gross),
    netPct: pct(cf),
    afterTaxPct: pct(cfAfter),
    incomeMan: income,
    expenseMan: expense,
    cashFlowMan: cf,
    cashFlowAfterTaxMan: cfAfter,
  };
}
