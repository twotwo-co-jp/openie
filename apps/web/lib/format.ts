export const fmtMan = (v: number): string =>
  `${(Math.round(v * 10) / 10).toLocaleString("ja-JP")}万円`;
export const fmtNum = (v: number): string => (Math.round(v * 10) / 10).toLocaleString("ja-JP");
export const fmtPct = (v: number): string => `${(Math.round(v * 100) / 100).toFixed(2)}%`;
