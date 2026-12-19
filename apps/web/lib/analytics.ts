/**
 * Google タグマネージャー（GTM）。解析の中身（Googleアナリティクス等）は GTM のコンテナ側で管理する。
 *
 * ID は環境変数 NEXT_PUBLIC_GTM_ID で渡す（ビルド時に埋め込まれる。変更後は再デプロイが必要）。
 * Vercel では Production 環境にだけ設定する。未設定の環境（プレビュー・ローカル）では何も読み込まず、
 * 開発中のアクセスが集計に混ざらない。
 *
 * タグの内容を変えたら、必ず /privacy の記載（取得する情報・目的）も合わせて更新する。
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
