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
| 第2期 | 地図で探す、投資する | 外部数据、人工核验、合规审查 |
| 第3期 | 保有・管理 | 需要登录 + Postgres + 隐私方案 |

## 当前状态

所有数值是**架空的样本数据**（`packages/data/data/areas.sample.json`），页面上都有「サンプル（架空）」标识。尚未接入真实数据。

## 结构

- `apps/web` — Next.js 16（App Router，全静态），Tailwind 4，ui-sdk
- `packages/calc` — 贷款・税费・利回り・推定价格的纯计算（含测试）
- `packages/data` — 数据类型与 `AreaRepository`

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

## 未决事项

- 商业模式（PR・导流广告）
- 运营主体与合规负责人
- 事业者数据（免许・处分）由谁维护
- 国土交通省 API 的使用条款与出典要求（做 `packages/ingest` 前确认）
