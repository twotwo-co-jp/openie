/**
 * 不動産情報ライブラリ（XIT001）から取引事例を取得し、市区町村ごとに集計して JSON に書き出す。
 *
 *   REINFOLIB_API_KEY=... node src/cli.ts --cities 13112,14131 --to 2026Q2 [--out out/stats.json]
 *
 * 規約（docs/compliance.md）：APIキーは公開しない。リクエストは間隔を空ける。
 * 取得した原データは .cache/ に保存する（git 管理外）。公開するのは集計値だけ。
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { aggregateAll, qIndex } from "./aggregate.ts";
import { fetchTrades } from "./client.ts";
import type { RawTrade } from "./types.ts";

const arg = (name: string): string | undefined => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};

const apiKey = process.env.REINFOLIB_API_KEY;
if (!apiKey) throw new Error("環境変数 REINFOLIB_API_KEY が未設定です");
const cities = (arg("cities") ?? "").split(",").filter(Boolean);
const to = /^(\d{4})Q([1-4])$/.exec(arg("to") ?? "");
if (cities.length === 0 || !to) throw new Error("使い方: --cities 13112,14131 --to 2026Q2");

const latest = qIndex({ year: Number(to[1]), quarter: Number(to[2]) });
const out = arg("out") ?? "out/stats.json";
const cacheDir = join(import.meta.dirname, "..", ".cache");
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// 取引価格情報のみ取得する（成約価格情報と重複するため。方針は docs/compliance.md）。
const raw: RawTrade[] = [];
for (const city of cities) {
  for (let q = latest - 7; q <= latest; q++) {
    const year = Math.floor(q / 4);
    const quarter = ((q % 4) + 1) as 1 | 2 | 3 | 4;
    const file = join(cacheDir, `${city}-${year}Q${quarter}.json`);
    let rows: RawTrade[];
    if (existsSync(file)) {
      rows = JSON.parse(readFileSync(file, "utf8")) as RawTrade[];
    } else {
      rows = await fetchTrades({ apiKey, city, year, quarter, priceClassification: "01" });
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, JSON.stringify(rows));
      await sleep(1500);
    }
    raw.push(...rows);
    console.log(`${city} ${year}Q${quarter}: ${rows.length}件`);
  }
}

const stats = aggregateAll(raw, latest);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(stats, null, 2) + "\n");
console.log(`${stats.length}市区町村を ${out} に書き出しました`);
