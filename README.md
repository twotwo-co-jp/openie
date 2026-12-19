# Open家（オープンイエ）

不動産を、もっと透明に。出典と時点つきで、誰でも見られる形に。

https://openie.jp

## 開発

```
pnpm install
pnpm dev
pnpm typecheck
pnpm test
pnpm build
```

- `apps/web` — Next.js（App Router、完全静的）
- `packages/calc` — 計算（ローンの返済、税、利回り、推定価格）
- `packages/data` — データの型と `AreaRepository`

現在の数値はすべて架空のサンプルです（`packages/data/data/areas.sample.json`）。

## デプロイ（Vercel）

Root Directory を `apps/web` にし、「Include source files outside of the Root Directory」を有効にします。環境変数 `NEXT_PUBLIC_GTM_ID` は Production のみに設定します。

## ドキュメント

- [docs/compliance.md](./docs/compliance.md) — 法令・規約への対応とデータの出典
- [docs/checklist.md](./docs/checklist.md) — 公開前チェックリスト
- [AGENTS.md](./AGENTS.md) — 開発上の約束事
