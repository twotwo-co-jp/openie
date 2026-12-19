# AGENTS.md

## ui-sdk

UI 部件用 `@ui-sdk/react` + `@ui-sdk/core`（Vercel Labs，beta）。版本固定为 `0.1.0-beta.26`（精确版本），未经确认不要升级。

- 文档：`apps/web/node_modules/@ui-sdk/react/docs/llms.txt`
- CSS 顺序：`@import "@ui-sdk/core/layer.css"; @import "tailwindcss"; @import "@ui-sdk/core/web.css" layer(components);`
- 主题只通过 `--ui-*` 变量，定义在 `apps/web/app/globals.css`。
- 部件按入口引入，如 `@ui-sdk/react/combobox`。

## 设计规则

- 形状・字体・部件结构沿用 ui-sdk 默认（直角、系统字体）。配色只用 Tailwind 标准调色板，并向原型（Open家 UI原型）的暖色靠拢。浅色：页面底 `stone-50`、卡片白、文字 `stone-800/600`、主色 `orange-700`（按钮字 `orange-50`）、淡面 `orange-100`、边框 `stone-300`、滑块轨道 `stone-300`、サンプル标识 `amber`。深色：底 `stone-900`、卡片 `stone-800`、文字 `orange-50`/次要 `stone-300`、主色 `orange-300`（按钮字 `stone-950`）、边框 `stone-600`、滑块轨道 `stone-500`。不写自定义色值；`globals.css` 顶部那一块是唯一定义配色的地方（`--ui-*`、`--sample*`、`--track` 指向 `var(--color-*)`，浅色/深色各一组）。其余代码只用语义名：强调 `text-primary / stroke-primary / bg-primary/10`，样本标识 `text-sample / bg-sample-wash / border-sample-line`。对比度同时按 WCAG 2 比率和 APCA（Lc）检查；深色用 APCA 衡量更严，改色后要重新验证。
- 能用 ui-sdk 部件的地方一律用部件：Button（`LinkButton`）、Field/Input、Select、Slider、Accordion、SegmentedControl、Combobox、Separator。表格、徽标等 ui-sdk 没有的部分用 Tailwind，颜色只用 `bg-background / text-muted-foreground / border-border` 这类映射到 `--ui-*` 的名称，不写裸色值。
- 不使用 `rounded-*`。
- 数字用 `num` 工具类（等宽数字）。
- 样本数据必须带 `SampleBadge`。

## 数据与合规

- 每个数字都要有出典・时点・件数；推定只给区间；样本数 < 30 不给推定。
- 不做物件媒介和个别商品推荐；带报酬的链接标注「PR」。
- 数据通过 `AreaRepository` 读取，页面不直接依赖 JSON 文件。
