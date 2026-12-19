/**
 * 不動産情報ライブラリ XIT001（不動産価格（取引価格・成約価格）情報取得API）の1行。
 * 仕様：https://www.reinfolib.mlit.go.jp/help/apiManual/xit001/
 * 値はすべて文字列で返る。使うものだけを定義している。
 */
export interface RawTrade {
  Type?: string; // 例：中古マンション等
  Prefecture?: string;
  Municipality?: string;
  MunicipalityCode?: string;
  DistrictName?: string;
  /** 取引価格（総額・円） */
  TradePrice?: string;
  /** 面積（㎡） */
  Area?: string;
  BuildingYear?: string;
  /** 例：2024年第2四半期 */
  Period?: string;
  /** 取引の事情等 */
  Remarks?: string;
  /** 不動産取引価格情報／成約価格情報 */
  PriceCategory?: string;
}

export interface Trade {
  type: string;
  prefecture: string;
  municipality: string;
  municipalityCode: string;
  district: string;
  priceYen: number;
  areaSqm: number;
  /** ㎡単価（円/㎡）＝ 取引価格 ÷ 面積 */
  unitYen: number;
  buildingYear: string;
  year: number;
  quarter: 1 | 2 | 3 | 4;
  remarks: string;
  category: string;
}

export interface AreaStats {
  municipalityCode: string;
  name: string;
  /** 集計に使った事例数（直近4四半期） */
  n: number;
  /** n が足りず、推定・相場として出せない */
  insufficient: boolean;
  /** ㎡単価の中央値（万円/㎡）。直近4四半期。insufficient のときは null */
  unitMan: number | null;
  /** 70㎡あたりに換算した価格の中央値（万円）。insufficient のときは null */
  median70Man: number | null;
  /** 前年同期比（%）。比較できる件数がなければ null */
  yoyPct: number | null;
  /** 四半期ごとの㎡単価の中央値（万円/㎡）。件数が足りない四半期は null */
  trend: { label: string; unitMan: number | null; n: number }[];
  /** 集計期間（直近4四半期）の表記 */
  period: string;
}
