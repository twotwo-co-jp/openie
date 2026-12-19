/**
 * 国土交通省「不動産情報ライブラリ」の利用規約が求める表記。
 * 出典：https://www.reinfolib.mlit.go.jp/help/termsOfUse/（2025-06-18 改定版を確認）。
 * 規約は予告なく変わるため、データ接続前と定期的に原文を再確認すること。
 * 文言は規約の記載例のとおりに保つ。勝手に言い換えない。
 */
export const MLIT_SOURCE_URL = "https://www.reinfolib.mlit.go.jp/";

/** 出典の記載例（原文）。 */
export const MLIT_CREDIT = "出典：国土交通省 不動産情報ライブラリ";

/** 加工して公開する場合の追加記載（「コンテンツの名称（国土交通省）をもとに○○作成」の形）。 */
export const MLIT_PROCESSED = "「不動産取引価格情報」「成約価格情報」（国土交通省）をもとにOpen家が作成";

/** API を使うサービスが、利用者の見える場所に表示する文言（API利用規約 第7条）。 */
export const MLIT_API_DISCLAIMER =
  "このサービスは、国土交通省の不動産情報ライブラリのAPI機能を使用していますが、提供情報の最新性、正確性、完全性等が保証されたものではありません";
