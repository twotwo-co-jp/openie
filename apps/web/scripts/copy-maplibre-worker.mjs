// MapLibre のワーカーは別ファイルとして配信する必要がある（Next のバンドラーでは正しく解決されない）。
// ワーカーとそれが読み込む共有チャンクを node_modules から public/maplibre へコピーする。
// コピー先は .gitignore 済み。dev / build の前に自動で実行される。
import { cpSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const dist = join(dirname(require.resolve("maplibre-gl/package.json")), "dist");
const out = join(import.meta.dirname, "..", "public", "maplibre");
mkdirSync(out, { recursive: true });
for (const f of ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"]) cpSync(join(dist, f), join(out, f));
