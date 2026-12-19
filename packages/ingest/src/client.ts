import type { RawTrade } from "./types.ts";

const ENDPOINT = "https://www.reinfolib.mlit.go.jp/ex-api/external/XIT001";

export interface FetchOptions {
  apiKey: string;
  /** 5桁の市区町村コード */
  city: string;
  year: number;
  quarter: 1 | 2 | 3 | 4;
  /** 01＝取引価格情報、02＝成約価格情報。未指定は両方（重複に注意） */
  priceClassification?: "01" | "02";
}

/**
 * 応答の形はマニュアルの出力例が空のため未確認。配列そのもの、または { data: [...] } を受け付ける。
 * 最初の実データを取得したら、形を確認してここを確定させること。
 * データがない場合は 404 が返る（マニュアル Q.8）ので、空として扱う。
 */
export function extractRows(json: unknown): RawTrade[] {
  if (Array.isArray(json)) return json as RawTrade[];
  if (json && typeof json === "object" && Array.isArray((json as { data?: unknown }).data)) {
    return (json as { data: RawTrade[] }).data;
  }
  throw new Error("想定外の応答形式です（配列または { data: [...] } を期待）");
}

/** APIキーはブラウザに出さない。この関数はサーバー側（ローカルのスクリプト）でだけ使う。 */
export async function fetchTrades(o: FetchOptions): Promise<RawTrade[]> {
  const q = new URLSearchParams({ year: String(o.year), quarter: String(o.quarter), city: o.city });
  if (o.priceClassification) q.set("priceClassification", o.priceClassification);
  const res = await fetch(`${ENDPOINT}?${q}`, { headers: { "Ocp-Apim-Subscription-Key": o.apiKey } });
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`XIT001 ${o.city} ${o.year}Q${o.quarter}: HTTP ${res.status}`);
  return extractRows(await res.json());
}
