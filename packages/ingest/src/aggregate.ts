import type { AreaStats, RawTrade, Trade } from "./types.ts";

/** これ未満の件数では、中央値・推定を出さない（サイトの既定ルール）。 */
export const MIN_SAMPLES = 30;

/** 相場に使う種別。マンションの70㎡換算を出すので、まず区分所有のみ。 */
export const TARGET_TYPE = "中古マンション等";

/** 70㎡換算の基準面積。 */
export const REFERENCE_SQM = 70;

/**
 * 「取引の事情等」にこの語を含む事例は、通常の市場取引ではないため集計から外す。
 * 方針の暫定値。変更したら docs/compliance.md の記載と合わせること。
 */
export const EXCLUDE_REMARKS = ["関係者間取引", "調停・競売等"] as const;

const QUARTER_RE = /^(\d{4})年第([1-4])四半期$/;

export function parsePeriod(s: string | undefined): { year: number; quarter: 1 | 2 | 3 | 4 } | null {
  const m = QUARTER_RE.exec((s ?? "").trim());
  if (!m) return null;
  return { year: Number(m[1]), quarter: Number(m[2]) as 1 | 2 | 3 | 4 };
}

export function normalize(r: RawTrade): Trade | null {
  const period = parsePeriod(r.Period);
  const priceYen = Number(r.TradePrice);
  const areaSqm = Number(r.Area);
  if (!period || !Number.isFinite(priceYen) || !Number.isFinite(areaSqm) || priceYen <= 0 || areaSqm <= 0) return null;
  if (!r.MunicipalityCode || !r.Municipality) return null;
  return {
    type: r.Type ?? "",
    prefecture: r.Prefecture ?? "",
    municipality: r.Municipality,
    municipalityCode: r.MunicipalityCode,
    district: r.DistrictName ?? "",
    priceYen,
    areaSqm,
    unitYen: priceYen / areaSqm,
    buildingYear: r.BuildingYear ?? "",
    year: period.year,
    quarter: period.quarter,
    remarks: r.Remarks ?? "",
    category: r.PriceCategory ?? "",
  };
}

/**
 * 取引価格情報と成約価格情報に同じ取引が載っている場合がある（利用規約 第5条(2)）。
 * 種別・地区・価格・面積・築年・時期が一致する行を同一取引の候補とし、両方の区分にあるときは
 * 取引価格情報の側だけを残す。同じ区分の中の一致は別々の取引かもしれないので、そのまま残す。
 */
export function dedupe(trades: Trade[]): Trade[] {
  const key = (t: Trade) =>
    [t.municipalityCode, t.district, t.type, t.priceYen, t.areaSqm, t.buildingYear, t.year, t.quarter].join("|");
  const categoriesByKey = new Map<string, Set<string>>();
  for (const t of trades) {
    const set = categoriesByKey.get(key(t)) ?? new Set<string>();
    set.add(t.category);
    categoriesByKey.set(key(t), set);
  }
  const SOLD = "成約価格情報";
  return trades.filter((t) => !(t.category === SOLD && (categoriesByKey.get(key(t))?.size ?? 0) > 1));
}

export function isUsable(t: Trade): boolean {
  if (t.type !== TARGET_TYPE) return false;
  return !EXCLUDE_REMARKS.some((w) => t.remarks.includes(w));
}

export function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const v = [...values].sort((a, b) => a - b);
  const mid = Math.floor(v.length / 2);
  return v.length % 2 === 1 ? (v[mid] as number) : ((v[mid - 1] as number) + (v[mid] as number)) / 2;
}

const qIndex = (t: { year: number; quarter: number }): number => t.year * 4 + (t.quarter - 1);
const qLabel = (i: number): string => `${Math.floor(i / 4)}Q${(i % 4) + 1}`;
const man = (yen: number): number => Math.round((yen / 10_000) * 10) / 10;

/**
 * 1つの市区町村の集計。latest は集計に含める最新の四半期（year*4+quarter-1）。
 * 直近4四半期を「いま」、その前の4四半期を「前年同期」とする。
 */
export function aggregateMunicipality(
  trades: Trade[],
  latest: number,
  trendQuarters = 8,
): AreaStats | null {
  const first = trades[0];
  if (!first) return null;
  const usable = dedupe(trades).filter(isUsable);
  const inRange = (t: Trade, from: number, to: number) => qIndex(t) >= from && qIndex(t) <= to;
  const now = usable.filter((t) => inRange(t, latest - 3, latest));
  const prev = usable.filter((t) => inRange(t, latest - 7, latest - 4));

  const nowMed = now.length >= MIN_SAMPLES ? median(now.map((t) => t.unitYen)) : null;
  const prevMed = prev.length >= MIN_SAMPLES ? median(prev.map((t) => t.unitYen)) : null;

  const trend = Array.from({ length: trendQuarters }, (_, k) => {
    const q = latest - (trendQuarters - 1) + k;
    const rows = usable.filter((t) => qIndex(t) === q);
    return { label: qLabel(q), unitMan: rows.length >= MIN_SAMPLES ? man(median(rows.map((t) => t.unitYen)) as number) : null, n: rows.length };
  });

  return {
    municipalityCode: first.municipalityCode,
    name: `${first.prefecture}${first.municipality}`,
    n: now.length,
    insufficient: nowMed === null,
    unitMan: nowMed === null ? null : man(nowMed),
    median70Man: nowMed === null ? null : man(nowMed * REFERENCE_SQM),
    yoyPct: nowMed !== null && prevMed !== null ? Math.round(((nowMed / prevMed - 1) * 100) * 10) / 10 : null,
    trend,
    period: `${qLabel(latest - 3)}–${qLabel(latest)}`,
  };
}

/** 市区町村コードごとに集計する。 */
export function aggregateAll(raw: RawTrade[], latest: number): AreaStats[] {
  const byCity = new Map<string, Trade[]>();
  for (const r of raw) {
    const t = normalize(r);
    if (!t) continue;
    byCity.set(t.municipalityCode, [...(byCity.get(t.municipalityCode) ?? []), t]);
  }
  return [...byCity.values()].map((ts) => aggregateMunicipality(ts, latest)).filter((s): s is AreaStats => s !== null);
}

export { qIndex };
