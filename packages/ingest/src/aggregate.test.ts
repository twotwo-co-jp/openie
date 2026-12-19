import { describe, expect, it } from "vitest";
import { aggregateMunicipality, dedupe, median, MIN_SAMPLES, normalize, parsePeriod, qIndex } from "./aggregate.ts";
import type { RawTrade } from "./types.ts";

const row = (o: Partial<RawTrade> = {}): RawTrade => ({
  Type: "中古マンション等", Prefecture: "東京都", Municipality: "世田谷区", MunicipalityCode: "13112",
  DistrictName: "太子堂", TradePrice: "70000000", Area: "70", BuildingYear: "2010年",
  Period: "2026年第2四半期", Remarks: "", PriceCategory: "不動産取引価格情報", ...o,
});

const trades = (raws: RawTrade[]) => raws.map((r) => normalize(r)!).filter(Boolean);
const LATEST = qIndex({ year: 2026, quarter: 2 });

describe("parsePeriod / normalize", () => {
  it("parses a quarter label", () => {
    expect(parsePeriod("2026年第2四半期")).toEqual({ year: 2026, quarter: 2 });
    expect(parsePeriod("2026年")).toBeNull();
  });
  it("computes unit price and rejects broken rows", () => {
    expect(normalize(row())!.unitYen).toBe(1_000_000);
    expect(normalize(row({ Area: "" }))).toBeNull();
    expect(normalize(row({ TradePrice: "abc" }))).toBeNull();
    expect(normalize(row({ Period: "不明" }))).toBeNull();
  });
});

describe("median", () => {
  it("handles odd, even and empty", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([1, 2, 3, 4])).toBe(2.5);
    expect(median([])).toBeNull();
  });
});

describe("dedupe", () => {
  it("drops the sold-price copy of a trade that is in both categories", () => {
    const a = trades([row(), row({ PriceCategory: "成約価格情報" })]);
    const d = dedupe(a);
    expect(d).toHaveLength(1);
    expect(d[0]!.category).toBe("不動産取引価格情報");
  });
  it("keeps identical rows within one category and sold-only rows", () => {
    expect(dedupe(trades([row(), row()]))).toHaveLength(2);
    expect(dedupe(trades([row({ PriceCategory: "成約価格情報" })]))).toHaveLength(1);
  });
});

describe("aggregateMunicipality", () => {
  const many = (n: number, price: number, period: string, o: Partial<RawTrade> = {}) =>
    Array.from({ length: n }, () => row({ TradePrice: String(price), Period: period, ...o }));

  it("reports insufficient below the minimum sample size", () => {
    const s = aggregateMunicipality(trades(many(MIN_SAMPLES - 1, 70_000_000, "2026年第2四半期")), LATEST)!;
    expect(s.insufficient).toBe(true);
    expect(s.unitMan).toBeNull();
    expect(s.median70Man).toBeNull();
    expect(s.n).toBe(MIN_SAMPLES - 1);
  });
  it("computes median, 70sqm price and year-over-year change", () => {
    const now = many(MIN_SAMPLES, 70_000_000, "2026年第1四半期"); // 100万円/㎡
    const prev = many(MIN_SAMPLES, 63_000_000, "2025年第1四半期"); // 90万円/㎡
    const s = aggregateMunicipality(trades([...now, ...prev]), LATEST)!;
    expect(s.unitMan).toBe(100);
    expect(s.median70Man).toBe(7000);
    expect(s.yoyPct).toBeCloseTo(11.1, 1);
    expect(s.period).toBe("2025Q3–2026Q2");
  });
  it("gives no yoy when the previous year is too thin", () => {
    const s = aggregateMunicipality(trades(many(MIN_SAMPLES, 70_000_000, "2026年第2四半期")), LATEST)!;
    expect(s.yoyPct).toBeNull();
  });
  it("excludes related-party deals, auctions and non-condo types", () => {
    const good = many(MIN_SAMPLES, 70_000_000, "2026年第2四半期");
    const bad = [
      ...many(20, 7_000_000, "2026年第2四半期", { Remarks: "関係者間取引" }),
      ...many(20, 7_000_000, "2026年第2四半期", { Remarks: "調停・競売等" }),
      ...many(20, 7_000_000, "2026年第2四半期", { Type: "宅地(土地)" }),
    ];
    const s = aggregateMunicipality(trades([...good, ...bad]), LATEST)!;
    expect(s.n).toBe(MIN_SAMPLES);
    expect(s.unitMan).toBe(100);
  });
  it("marks thin quarters in the trend as null", () => {
    const s = aggregateMunicipality(trades(many(MIN_SAMPLES, 70_000_000, "2026年第2四半期")), LATEST)!;
    expect(s.trend).toHaveLength(8);
    expect(s.trend.at(-1)).toEqual({ label: "2026Q2", unitMan: 100, n: MIN_SAMPLES });
    expect(s.trend[0]!.unitMan).toBeNull();
  });
});
