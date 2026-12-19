# Open家（オープンイエ）— openie.jp

不动产数据公开平台。出典・时点つき，で誰でも見られる形に。

## 范围（已统一）

- 品牌：Open家（オープンイエ）
- 模块：エリア相場／推定価格／税金・費用、地図で探す、投資する、住む／保有・管理／学ぶ
- 用户：买房人、投资人、业主、房东
- 数据范围：首都圏 × 市区町村／駅圏

## 分期

| 期 | 内容 | 性质 |
|---|---|---|
| 第1期（当前） | エリア相場・推定価格・税金費用・住む・学ぶ | 纯静态，无运行时数据库 |
| 第2期 | 地図で探す（已做：`/map`）、投资する（已做：`/invest`，利回り与现金流试算；免许・处分确认、J-REIT 待做） | 外部数据、人工核验、合规审查 |
| 第3期 | 保有・管理 | 需要登录 + Postgres + 隐私方案 |

## 当前状态

所有数值是**架空的样本数据**（`packages/data/data/areas.sample.json`），页面上都有「サンプル（架空）」标识。尚未接入真实数据。

## 结构

- `apps/web` — Next.js 16（App Router，全静态），Tailwind 4，ui-sdk
- `packages/calc` — 贷款・税费・利回り・推定价格的纯计算（含测试）
- `packages/data` — 数据类型与 `AreaRepository`

### 地图（`/map`）

MapLibre GL + 国土地理院淡色地图瓦片（需标注出典「国土地理院」）。MapLibre 的 worker 文件由 `apps/web/scripts/copy-maplibre-worker.mjs` 在 `dev`/`build` 前复制到 `public/maplibre/`（已 gitignore），不要手工提交。各エリア的 `lat/lng` 是最近车站的大致位置（3位小数），不代表エリア范围。浏览器会直接向国土地理院请求瓦片，隐私政策已写明。

## 命令

```
pnpm install
pnpm dev
pnpm typecheck
pnpm test
pnpm build
```

## 部署（Vercel）

Root Directory 设为 `apps/web`，并开启 “Include source files outside of the Root Directory”。

## 合规原则

每个数字带出典・时点・件数；推定只给区间；样本不足不推定；不做物件媒介和商品推荐；广告标注「PR」。

## 公开前检查清单（运营者・法务页・解析）

- [ ] 填写 `apps/web/lib/operator.ts` 里仍为 null 的项目（运营责任者、所在地、联系方式、制定日期）。未填完时 `/about` `/privacy` `/terms` `/contact` 显示「未定」和「案」。
- [ ] 四个法务页经法务审阅后再定稿。
- [ ] **解析（GTM）**：ID 通过环境变量 `NEXT_PUBLIC_GTM_ID` 传入（`apps/web/lib/analytics.ts`），构建时嵌入，改值后需重新部署。**只在 Vercel 的 Production 环境设置 `GTM-5MLRQ5GX`**；未设置的环境（预览、本地）不加载 GTM。忘记设置会变成不统计。
  - [ ] `/privacy` 第2节写的是"通过 Google タグ マネージャー 配信 Google アナリティクス，用于统计分析，不用于广告"。**GTM 容器里实际放了什么，必须与这段一致**；加了广告、再营销、其他第三方标签，要先改 `/privacy`。
  - [ ] 在 GA 里确认数据保留期限等设置，并按需要决定是否加 Cookie 同意横幅（尤其是容器里一旦有广告类标签）。
  - [ ] 是否需要按日本电气通信事业法的"外部送信规律"另行公示，请法务判断。

## 未决事项

- 商业模式（PR・导流广告）
- 运营主体与合规负责人
- 事业者数据（免许・处分）由谁维护
- 国土交通省 API 的使用条款与出典要求（做 `packages/ingest` 前确认）
