import { loanMonthlyYen } from "./loan";

export type TaxPropertyType = "used" | "new" | "land";

export interface TaxInput {
  /** 物件価格（万円） */
  priceMan: number;
  type: TaxPropertyType;
  /** 借入額（万円）。物件価格を超える場合は物件価格に切り詰める */
  loanMan: number;
  /** 年利（小数。1.2% = 0.012） */
  rate: number;
  years: number;
}

export interface TaxResult {
  assessedMan: number;
  annualPropertyTaxMan: number;
  acquisitionTaxMan: number;
  registrationTaxMan: number;
  brokerFeeMan: number;
  stampMan: number;
  feesMan: number;
  loanMan: number;
  monthlyYen: number;
  totalRepaymentMan: number;
}

/** 前提はUIにも表示すること。簡易計算であり、軽減措置は反映しない。 */
export const TAX_ASSUMPTIONS = {
  assessedRatio: 0.7,
  propertyTaxRate: 0.014,
  cityPlanningTaxRate: 0.003,
  acquisitionTaxRate: 0.03,
  registrationTaxRate: 0.003,
  brokerRate: 0.03,
  brokerFixedMan: 6,
  consumptionTax: 0.1,
} as const;

function stampDutyMan(priceMan: number): number {
  if (priceMan >= 5000) return 3;
  if (priceMan >= 1000) return 1;
  return 0.5;
}

export function calcTax(input: TaxInput): TaxResult {
  const a = TAX_ASSUMPTIONS;
  const priceMan = Math.max(0, input.priceMan);
  const loanMan = Math.min(Math.max(0, input.loanMan), priceMan);
  const assessedMan = priceMan * a.assessedRatio;
  const annualPropertyTaxMan = assessedMan * (a.propertyTaxRate + a.cityPlanningTaxRate);
  const acquisitionTaxMan = assessedMan * a.acquisitionTaxRate;
  const registrationTaxMan = assessedMan * a.registrationTaxRate;
  const brokerFeeMan =
    input.type === "new" ? 0 : (priceMan * a.brokerRate + a.brokerFixedMan) * (1 + a.consumptionTax);
  const stampMan = stampDutyMan(priceMan);
  const feesMan = acquisitionTaxMan + registrationTaxMan + brokerFeeMan + stampMan;
  const monthlyYen = loanMonthlyYen(loanMan * 10_000, input.rate, input.years);
  return {
    assessedMan,
    annualPropertyTaxMan,
    acquisitionTaxMan,
    registrationTaxMan,
    brokerFeeMan,
    stampMan,
    feesMan,
    loanMan,
    monthlyYen,
    totalRepaymentMan: (monthlyYen * input.years * 12) / 10_000,
  };
}

export interface Range {
  lo: number;
  hi: number;
}

export interface TaxRangeResult {
  acquisitionTaxMan: Range;
  registrationTaxMan: Range;
  /** 法定上限額（実際は下回ることがある）。幅は持たせない */
  brokerFeeCapMan: number;
  stampMan: number;
  feesMan: Range;
  annualPropertyTaxMan: Range;
  loanMan: number;
  monthlyYen: number;
  totalRepaymentMan: number;
}

/**
 * 税費はレンジでのみ示す。下限・上限の取り方（UIにも表示すること）：
 * - 評価額は価格の60〜80%
 * - 不動産取得税：下限は軽減・控除で0、上限は評価額×3%
 * - 登録免許税：下限は軽減税率（評価額×0.3%＋借入×0.1%）、上限は評価額×1.5%＋借入×0.4%
 * - 固定資産税・都市計画税：下限は特例等で約半分になる場合、上限は特例なし
 * 仲介手数料は法定上限、印紙税は目安額で固定。
 */
export const TAX_RANGE_ASSUMPTIONS = {
  assessedRatio: { lo: 0.6, hi: 0.8 },
  acquisitionTaxRate: 0.03,
  registrationRate: { lo: 0.003, hi: 0.015 },
  mortgageRegistrationRate: { lo: 0.001, hi: 0.004 },
  propertyTaxReliefFactor: 0.5,
} as const;

export function calcTaxRange(input: TaxInput): TaxRangeResult {
  const a = TAX_ASSUMPTIONS;
  const r = TAX_RANGE_ASSUMPTIONS;
  const base = calcTax(input);
  const price = Math.max(0, input.priceMan);
  const loan = base.loanMan;
  const assessed = { lo: price * r.assessedRatio.lo, hi: price * r.assessedRatio.hi };

  const acquisitionTaxMan = { lo: 0, hi: assessed.hi * r.acquisitionTaxRate };
  const registrationTaxMan = {
    lo: assessed.lo * r.registrationRate.lo + loan * r.mortgageRegistrationRate.lo,
    hi: assessed.hi * r.registrationRate.hi + loan * r.mortgageRegistrationRate.hi,
  };
  const fixed = base.brokerFeeMan + base.stampMan;
  const rate = a.propertyTaxRate + a.cityPlanningTaxRate;
  return {
    acquisitionTaxMan,
    registrationTaxMan,
    brokerFeeCapMan: base.brokerFeeMan,
    stampMan: base.stampMan,
    feesMan: {
      lo: acquisitionTaxMan.lo + registrationTaxMan.lo + fixed,
      hi: acquisitionTaxMan.hi + registrationTaxMan.hi + fixed,
    },
    annualPropertyTaxMan: {
      lo: assessed.lo * rate * r.propertyTaxReliefFactor,
      hi: assessed.hi * rate,
    },
    loanMan: loan,
    monthlyYen: base.monthlyYen,
    totalRepaymentMan: base.totalRepaymentMan,
  };
}
