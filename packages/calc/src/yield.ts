import { loanMonthlyYen } from "./loan";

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

export interface InvestmentInput extends Omit<YieldInput, "taxRate"> {
  /** 借入額（万円） */
  loanMan: number;
  /** 年利（0.012 のような小数） */
  rate: number;
  years: number;
}

export interface InvestmentResult {
  grossPct: number;
  /** 実質利回り＝（空室・経費を引いた年間収益）÷ 物件価格。購入諸費用・税金・返済は含まない。 */
  netPct: number;
  incomeMan: number;
  expenseMan: number;
  /** 年間の運営収益（NOI）。返済前。 */
  noiMan: number;
  loanMan: number;
  equityMan: number;
  annualDebtMan: number;
  /** 返済後の年間キャッシュフロー（税引前・元本返済を含めた現金の増減）。 */
  cashFlowMan: number;
  /** 自己資金（物件価格−借入額）に対する年間キャッシュフローの割合。自己資金が0なら null。 */
  equityYieldPct: number | null;
  /** 返済余裕率（NOI ÷ 年間返済額）。返済がなければ null。 */
  dscr: number | null;
}

/**
 * 利回りと、ローン返済後のキャッシュフロー。所得税・住民税・減価償却・購入諸費用は含めない。
 * 税引後の数字は前提が人によって大きく違うため、ここでは計算しない。
 */
export function calcInvestment(i: InvestmentInput): InvestmentResult {
  const y = calcYield({ ...i, taxRate: 0 });
  const loanMan = Math.min(Math.max(i.loanMan, 0), i.priceMan);
  const annualDebtMan = (loanMonthlyYen(loanMan * 10_000, i.rate, i.years) * 12) / 10_000;
  const equityMan = i.priceMan - loanMan;
  const cashFlowMan = y.cashFlowMan - annualDebtMan;
  return {
    grossPct: y.grossPct,
    netPct: y.netPct,
    incomeMan: y.incomeMan,
    expenseMan: y.expenseMan,
    noiMan: y.cashFlowMan,
    loanMan,
    equityMan,
    annualDebtMan,
    cashFlowMan,
    equityYieldPct: equityMan > 0 ? (cashFlowMan / equityMan) * 100 : null,
    dscr: annualDebtMan > 0 ? y.cashFlowMan / annualDebtMan : null,
  };
}
