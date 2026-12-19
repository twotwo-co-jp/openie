export type EstimateType = "mansion" | "house" | "land";

export interface EstimateInput {
  /** エリアの成約・取引㎡単価の中央値（万円/㎡） */
  unitMan: number;
  /** 根拠とした事例件数 */
  sampleCount: number;
  type: EstimateType;
  sizeSqm: number;
  ageYears: number;
  walkMinutes: number;
}

export interface EstimateResult {
  loMan: number;
  midMan: number;
  hiMan: number;
  ageFactor: number;
  walkFactor: number;
  typeFactor: number;
  spread: number;
}

/** 事例がこの件数未満のときは推定を表示しない */
export const MIN_SAMPLE_FOR_ESTIMATE = 30;

/** 単一点ではなくレンジで返す。事例が少ないほど広げ、極端に少なければ null。 */
export function calcEstimate(i: EstimateInput): EstimateResult | null {
  if (i.sampleCount < MIN_SAMPLE_FOR_ESTIMATE || i.sizeSqm <= 0) return null;
  const typeFactor = i.type === "mansion" ? 1 : i.type === "house" ? 0.72 : 0.85;
  const ageFactor = i.type === "land" ? 1 : Math.max(0.55, 1 - i.ageYears * 0.012);
  const walkFactor = Math.max(0.82, 1 - Math.max(0, i.walkMinutes - 5) * 0.008);
  const midMan = i.unitMan * typeFactor * ageFactor * walkFactor * i.sizeSqm;
  let spread = i.sampleCount >= 300 ? 0.1 : i.sampleCount >= 200 ? 0.14 : 0.18;
  if (i.type !== "mansion") spread += 0.05;
  return {
    loMan: midMan * (1 - spread),
    midMan,
    hiMan: midMan * (1 + spread),
    ageFactor,
    walkFactor,
    typeFactor,
    spread,
  };
}

export type ListingPosition = "below" | "low" | "mid" | "high" | "above";

export function positionInRange(priceMan: number, r: Pick<EstimateResult, "loMan" | "hiMan">): ListingPosition {
  if (priceMan < r.loMan) return "below";
  if (priceMan > r.hiMan) return "above";
  const pos = (priceMan - r.loMan) / (r.hiMan - r.loMan);
  return pos < 0.33 ? "low" : pos > 0.66 ? "high" : "mid";
}
