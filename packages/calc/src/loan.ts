/** 元利均等返済の月額（円）。principalYen は円、annualRate は 0.012 のような小数。 */
export function loanMonthlyYen(principalYen: number, annualRate: number, years: number): number {
  const n = years * 12;
  if (principalYen <= 0 || n <= 0) return 0;
  const m = annualRate / 12;
  if (m === 0) return principalYen / n;
  return (principalYen * m) / (1 - Math.pow(1 + m, -n));
}
