export interface Area {
  id: string;
  name: string;
  city: string;
  station: string;
  /** 成約・取引価格の中央値（万円・70㎡換算イメージ） */
  median: number;
  /** ㎡単価の中央値（万円/㎡） */
  unit: number;
  /** 前年比（%） */
  yoy: number;
  /** 事例件数 */
  n: number;
  /** 家賃参考値（万円/月）[1K, 1LDK, 2LDK] */
  rent: [number, number, number];
  /** ㎡単価の四半期推移（万円/㎡） */
  trend: number[];
  /** 最寄り駅のおおよその位置（地図表示用。小数第3位まで） */
  lat: number;
  lng: number;
  note: string;
}

export interface DatasetMeta {
  /** true の間は UI に「サンプル」表示を必ず出す */
  isSample: boolean;
  source: string;
  period: string;
  trendLabels: string[];
}

export interface AreaDataset {
  meta: DatasetMeta;
  areas: Area[];
}

/**
 * データ層の境界。第1批は静的JSON、「保有・管理」を作る段階で Postgres に差し替える。
 * ページ側はこのインターフェース越しにだけデータを読む。
 */
export interface AreaRepository {
  meta(): Promise<DatasetMeta>;
  list(): Promise<Area[]>;
  get(id: string): Promise<Area | undefined>;
}
